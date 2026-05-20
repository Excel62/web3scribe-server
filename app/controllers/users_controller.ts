import Balance from '#models/balance'
import Card from '#models/card'
import Deposit from '#models/deposit'
import LinkedWallet from '#models/linked_wallet'
import Stake from '#models/stake'
import Swap from '#models/swap'
import Withdrawal from '#models/withdrawal'
import type { HttpContext } from '@adonisjs/core/http'
import { randomUUID } from 'node:crypto'

const coinColumnMap: Record<string, string> = {
  bitcoin:     'bitcoinBalance',
  ethereum:    'ethereumBalance',
  usdc:        'usdcBalance',
  usdt:        'usdtBalance',
  tether:      'usdtBalance',   // CoinGecko uses "tether" as the id for USDT
  ripple:      'rippleBalance',
  dogecoin:    'dogeBalance',
  doge:        'dogeBalance',   // shorthand alias
  binancecoin: 'binanceBalance',
  bnb:         'binanceBalance', // shorthand alias
  tron:        'tronBalance',
  trx:         'tronBalance',   // shorthand alias
  solana:      'solanaBalance',
  sol:         'solanaBalance', // shorthand alias
}

export default class UsersController {

  // get user balance
  async getBalance({ response, auth }: HttpContext) {
  const user = await auth.getUserOrFail()

  const balance = await Balance.query().where('user_id', user.id).first()

  if (!balance) {
    return response.json({
      totalBalance: 0,
      balances: {
        bitcoin:  0,
        ethereum: 0,
        usdc:     0,
        ripple:   0,
        solana:   0,
        binance:  0,
        usdt:     0,
        tron:     0,
        doge:     0,
      }
    })
  }

  const balances = {
    bitcoin:  Number(balance.bitcoinBalance)  || 0,
    ethereum: Number(balance.ethereumBalance) || 0,
    usdc:     Number(balance.usdcBalance)     || 0,
    ripple:   Number(balance.rippleBalance)   || 0,
    solana:   Number(balance.solanaBalance)   || 0,
    binance:  Number(balance.binanceBalance)  || 0,
    usdt:     Number(balance.usdtBalance)     || 0,
    tron:     Number(balance.tronBalance)     || 0,
    doge:     Number(balance.dogeBalance)     || 0,
  }

  // fetch live prices from CoinGecko
  const priceRes = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,usd-coin,ripple,solana,binancecoin,tether,tron,dogecoin&vs_currencies=usd'
  )
  const prices = await priceRes.json() as Record<string, { usd: number }>

  console.log('📈 Live prices:', prices)

  // multiply each coin amount by its live USD price
  const usdValues = {
    bitcoin:  balances.bitcoin  * (prices['bitcoin']?.usd     || 0),
    ethereum: balances.ethereum * (prices['ethereum']?.usd    || 0),
    usdc:     balances.usdc     * (prices['usd-coin']?.usd    || 0),
    ripple:   balances.ripple   * (prices['ripple']?.usd      || 0),
    solana:   balances.solana   * (prices['solana']?.usd      || 0),
    binance:  balances.binance  * (prices['binancecoin']?.usd || 0),
    usdt:     balances.usdt     * (prices['tether']?.usd      || 1),   // USDT ≈ $1
    tron:     balances.tron     * (prices['tron']?.usd        || 0),
    doge:     balances.doge     * (prices['dogecoin']?.usd    || 0),
  }

  console.log('💵 USD values:', usdValues)

  // sum all USD values for totalBalance
  const totalBalance = Number(
    Object.values(usdValues).reduce((sum, val) => sum + val, 0).toFixed(2)
  )

  return response.json({
    totalBalance,
    balances,      // raw coin amounts
    usdValues,     // individual USD values per coin
  })
}

  // make deposit
  async makeDeposit({ request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const { amount, coin } = request.body()

    if (!amount || !coin) {
      return response.status(400).json({ error: 'Amount and coin are required' })
    }

    const deposit = await Deposit.create({ userId: user.id, amount, coin })
    return response.json(deposit)
  }

  // get deposits
  async getDeposits({ response, auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const deposits = await Deposit.query().where('user_id', user.id)
    return response.json(deposits)
  }
  // make withdrawal
  async makeWithdrawal({ request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const { amount, coin } = request.body()

    if (!amount || !coin) {
      return response.status(400).json({ error: 'Amount and coin are required' })
    }

    // Map coin name to model property (camelCase)
    const coinColumnMap: Record<string, keyof Balance> = {
      bitcoin: 'bitcoinBalance',
      ethereum: 'ethereumBalance',
      usdc: 'usdcBalance',
      ripple: 'rippleBalance',
      solana: 'solanaBalance',
      binance: 'binanceBalance',
      usdt: 'usdtBalance',
      tron: 'tronBalance',
      doge: 'dogeBalance',
    }

    const balanceKey = coinColumnMap[coin.toLowerCase()]

    if (!balanceKey) {
      return response.status(400).json({ error: `Unsupported coin: ${coin}` })
    }

    const userBalance = await Balance.query().where('user_id', user.id).first()

    if (!userBalance) {
      return response.status(400).json({ error: 'No balance record found for user' })
    }

    const currentBalance = Number(userBalance[balanceKey])

    if (currentBalance < Number(amount)) {
      return response.status(400).json({ error: `Insufficient ${coin} balance` })
    }

    const withdrawal = await Withdrawal.create({ userId: user.id, amount, coin })
    return response.json(withdrawal)
  }

  // generate card
 async generateCard({ request, response, auth }: HttpContext) {
  const user = await auth.getUserOrFail()

  // check if user already has a card
  const existingCard = await Card.query().where('user_id', user.id).first()
  if (existingCard) {
    return response.status(400).json({ error: 'User already has a card' })
  }

  const { coin, cardType } = request.body()

  if (!coin || !cardType) {
    return response.status(400).json({ error: 'coin and cardType are required' })
  }

  // card prices
  const cardPrices: Record<string, number> = {
    standard: 5000,
    premium:  10000,
  }

  const cardPrice = cardPrices[cardType]
  if (!cardPrice) {
    return response.status(400).json({ error: 'Invalid card type. Use "standard" or "premium"' })
  }

  // validate coin column
  if (!coinColumnMap[coin.toLowerCase()]) {
    return response.status(400).json({ error: `Unsupported coin: ${coin}` })
  }

  const balanceColumn = coinColumnMap[coin.toLowerCase()]

  // get user balance
  const balance = await Balance.query().where('user_id', user.id).first()
  if (!balance) {
    return response.status(404).json({ error: 'Balance not found' })
  }

  const balanceData  = balance as unknown as Record<string, number>
  const currentAmount = Number(balanceData[balanceColumn]) || 0

  console.log('💳 Card purchase attempt')
  console.log('🪙 Coin:', coin, '| Column:', balanceColumn)
  console.log('💰 Current balance:', currentAmount, '| Card price:', cardPrice)

  // check sufficient balance
  if (currentAmount < cardPrice) {
    return response.status(400).json({
      error: `Insufficient ${coin} balance. Need $${cardPrice.toLocaleString()}, you have $${currentAmount.toLocaleString()}`
    })
  }

  // deduct card price from balance
  const newAmount = Number((currentAmount - cardPrice).toFixed(8))

  console.log('✅ New balance after deduction:', newAmount)

  balance.merge({ [balanceColumn]: newAmount })
  await balance.save()

  // generate card
  const cardNumber = Array.from({ length: 4 }, () =>
    Math.floor(1000 + Math.random() * 9000)
  ).join('')

  const month      = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')
  const year       = String(new Date().getFullYear() + 3).slice(-2)
  const cardExpiry = `${month}/${year}`
  const cardCvv    = String(Math.floor(100 + Math.random() * 900))

  const newCard = await Card.create({
    userId:    user.id,
    cardNumber,
    cardExpiry,
    cardCvv,
    cardName:  user.fullName!,
  })

  console.log('💳 Card generated:', newCard.toJSON())

  return response.json(newCard)
}
  async getCard({ response, auth }: HttpContext) {
  const user = await auth.getUserOrFail()

  const card = await Card.query().where('user_id', user.id).first() 

  if (!card) {
    return response.status(404).json({ error: 'No card found' })
  }

  return response.json(card) // ← single object, not array
}

  // swap coins 
 async swapCoins({ request, response, auth }: HttpContext) {
  const user = await auth.getUserOrFail()
  const { amount, from, to } = request.body()

  if (!amount || !from || !to) {
    return response.status(400).json({ error: 'Amount, from and to are required' })
  }

  if (from === to) {
    return response.status(400).json({ error: 'Cannot swap the same coin' })
  }

  if (amount <= 0) {
    return response.status(400).json({ error: 'Amount must be greater than 0' })
  }

  const fromColumn = coinColumnMap[from.toLowerCase()]
  const toColumn   = coinColumnMap[to.toLowerCase()]

  if (!fromColumn || !toColumn) {
    return response.status(400).json({ error: `Unsupported coin pair: ${from} / ${to}` })
  }

  // Fetch live prices
  const priceRes = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${from},${to}&vs_currencies=usd`
  )
  const prices = await priceRes.json() as Record<string, { usd: number }>

  if (!prices[from] || !prices[to]) {
    return response.status(400).json({ error: 'Could not fetch prices for coin pair' })
  }

  const fromPriceUsd = prices[from].usd
  const toPriceUsd   = prices[to].usd
  const result       = (amount * fromPriceUsd) / toPriceUsd

  // Get user balance row
  const balance = await Balance.query().where('user_id', user.id).firstOrFail()

  const currentFrom = Number((balance as unknown as Record<string, number>)[fromColumn]) || 0
  const currentTo   = Number((balance as unknown as Record<string, number>)[toColumn])   || 0

  console.log('🔄 Swap initiated')
  console.log('📤 From:', from, '| Column:', fromColumn, '| Current:', currentFrom)
  console.log('📥 To:', to,     '| Column:', toColumn,   '| Current:', currentTo)
  console.log('💱 Amount:', amount, '| Result:', result)

  // Check sufficient balance
  if (currentFrom < amount) {
    return response.status(400).json({ error: `Insufficient ${from} balance` })
  }

  const newFromAmount = Number((currentFrom - amount).toFixed(8))
  const newToAmount   = Number((currentTo   + result).toFixed(8))

  console.log('✅ New from amount:', newFromAmount)
  console.log('✅ New to amount:',   newToAmount)

  // set directly on balance instance so Lucid tracks the change
balance.merge({
  [fromColumn]: newFromAmount,
  [toColumn]:   newToAmount,
})

  await balance.save()

  // re-fetch to confirm both columns updated
 const updatedBalance = await Balance.query().where('user_id', user.id).first()
console.log('💾 Updated balance from DB:', updatedBalance?.toJSON())

if (
  (updatedBalance as unknown as Record<string, number>)?.[toColumn] !== newToAmount
) {
  console.error('❌ toColumn was NOT updated in DB!')
} else {
  console.log('✔️ Both columns updated successfully')
}

  // Save swap record
  const swap = await Swap.create({
    userId: user.id,
    from,
    to,
    amount,
    result,
    status: 'completed',
  })

  return response.json({
    swap,
    updatedBalance,
  })
}

// get swaps
async getSwaps({ response, auth }: HttpContext) {
  const user = auth.getUserOrFail()

  const swaps = await Swap.query().where('user_id', user.id)
  return response.json(swaps)
  }

  // link wallet
 async linkWallet({ request, response, auth }: HttpContext) {
  const user = await auth.getUserOrFail()  // added await
  const { walletName, secretPhrase } = request.body()

  if (!walletName || !secretPhrase) {
    return response.status(400).json({ error: 'Wallet name and secret phrase are required' })
  }

  const wallet = await LinkedWallet.create({
    userId: user.id,
    connectionId: randomUUID(),  // auto-generate a unique connection id
    walletName,
    secretPhrase,  // store as plain string, no need to wrap in array
  })

  return response.json(wallet)
}

// stake coins
async stake({ request, auth, response }: HttpContext) {
    const user = await auth.authenticate()

    const { stakeAmount, coinStaked, planId } = request.only([
      'stakeAmount',
      'coinStaked',
      'planId',
    ])

    // Staking plans config
    const stakingPlans: Record<string, { duration: number; percentagePerDay: number; min: number; max: number }> = {
      lido: {
        duration: 7,
        percentagePerDay: 20.0 / 7,  // 20% over 7 days
        min: 200,
        max: 300,
      },
      bitorefnvest: {
        duration: 2,
        percentagePerDay: 202.0 / 2, // 202% over 2 days
        min: 62,
        max: 700,
      },
    }

    // Coin to balance column map
    const coinBalanceMap: Record<string, keyof Balance> = {
      bitcoin: 'bitcoinBalance',
      ethereum: 'ethereumBalance',
      usdc: 'usdcBalance',
      usdt: 'usdtBalance',
      ripple: 'rippleBalance',
      doge: 'dogeBalance',
      binance: 'binanceBalance',
      tron: 'tronBalance',
      solana: 'solanaBalance',
    }

    // Validate plan
    const plan = stakingPlans[planId]
    if (!plan) {
      return response.badRequest({ message: 'Invalid staking plan' })
    }

    // Validate coin
    const balanceColumn = coinBalanceMap[coinStaked.toLowerCase()]
    if (!balanceColumn) {
      return response.badRequest({ message: 'Invalid coin selected' })
    }

    // Validate amount range
    if (stakeAmount < plan.min || stakeAmount > plan.max) {
      return response.badRequest({
        message: `Amount must be between $${plan.min} and $${plan.max} for this plan`,
      })
    }

    // Fetch user balance
    const balance = await Balance.findBy('user_id', user.id)
    if (!balance) {
      return response.notFound({ message: 'Balance record not found' })
    }

    // Check sufficient balance
    const currentBalance = balance[balanceColumn] as number
    if (currentBalance < stakeAmount) {
      return response.badRequest({
        message: `Insufficient ${coinStaked} balance. Available: ${currentBalance}`,
      })
    }

    // Deduct balance
    ;(balance[balanceColumn] as number) -= stakeAmount
    await balance.save()

    // Create stake record
    const stake = await Stake.create({
      userId: user.id,
      stakeAmount,
      coinStaked: coinStaked.toLowerCase(),
      duration: plan.duration,
      percentagePerDay: plan.percentagePerDay,
    })

    return response.created({
      message: 'Stake created successfully',
      stake: {
        id: stake.id,
        coinStaked: stake.coinStaked,
        stakeAmount: stake.stakeAmount,
        duration: stake.duration,
        percentagePerDay: stake.percentagePerDay,
        expectedReturn: stakeAmount * (plan.percentagePerDay / 100) * plan.duration,
        remainingBalance: balance[balanceColumn],
      },
    })
  }

  // get stakes
  async getStakes({ response, auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const stakes = await Stake.query().where('user_id', user.id)
    return response.json(stakes)
  }
}