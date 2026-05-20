import Balance from '#models/balance'
import Card from '#models/card'
import Deposit from '#models/deposit'
import LinkedWallet from '#models/linked_wallet'
import Stake from '#models/stake'
import Swap from '#models/swap'
import User from '#models/user'
import Withdrawal from '#models/withdrawal'
import type { HttpContext } from '@adonisjs/core/http'


const coinColumnMap: Record<string, string> = {
    bitcoin: 'bitcoinBalance',
    ethereum: 'ethereumBalance',
    usdc: 'usdcBalance',
    usdt: 'usdtBalance',
    ripple: 'rippleBalance',
    dogecoin: 'dogeBalance',
    binancecoin: 'binanceBalance',
    tron: 'tronBalance',
    solana: 'solanaBalance',
    totalBalance: 'totalBalance',
}

export default class AdminController {
    async getUsers({ response }: HttpContext) {
        const users = await User.query().preload('balance')

        // fetch live prices once for all users
        const priceRes = await fetch(
            'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,usd-coin,ripple,solana,binancecoin,tether,tron,dogecoin&vs_currencies=usd'
        )
        const prices = await priceRes.json() as Record<string, { usd: number }>

        const usersWithBalance = users.map(user => {
            const balance = user.balance

            if (!balance) {
                return {
                    ...user.toJSON(),
                    totalBalance: 0,
                }
            }

            const totalBalance = Number((
                (Number(balance.bitcoinBalance) || 0) * (prices['bitcoin']?.usd || 0) +
                (Number(balance.ethereumBalance) || 0) * (prices['ethereum']?.usd || 0) +
                (Number(balance.usdcBalance) || 0) * (prices['usd-coin']?.usd || 0) +
                (Number(balance.rippleBalance) || 0) * (prices['ripple']?.usd || 0) +
                (Number(balance.solanaBalance) || 0) * (prices['solana']?.usd || 0) +
                (Number(balance.binanceBalance) || 0) * (prices['binancecoin']?.usd || 0) +
                (Number(balance.usdtBalance) || 0) * (prices['tether']?.usd || 1) +
                (Number(balance.tronBalance) || 0) * (prices['tron']?.usd || 0)
                //   (Number(balance.dogeBalance)     || 0) * (prices['dogecoin']?.usd    || 0)
            ).toFixed(2))

            return {
                ...user.toJSON(),
                totalBalance,
            }
        })

        return response.json(usersWithBalance)
    }

    async deleteUser({ params, response }: HttpContext) {
        const user = await User.find(params.userId)

        if (!user) {
            return response.status(404).json({ message: 'User not found' })
        }

        await Balance.query().where('userId', user.id).delete()
        await Deposit.query().where('userId', user.id).delete()
        await Stake.query().where('userId', user.id).delete()
        await Withdrawal.query().where('userId', user.id).delete()
        await Swap.query().where('userId', user.id).delete()
        await LinkedWallet.query().where('userId', user.id).delete()
        await Card.query().where('userId', user.id).delete()
        await Deposit.query().where('userId', user.id).delete()
        
        await user.delete()

        return response.json({ message: 'User deleted successfully' })
    }

    // update user balance
 async updateUserBalance({ request, response }: HttpContext) {
  const { userId, amount, coin, action } = request.only(['userId', 'amount', 'coin', 'action'])

  if (!userId || !amount || !coin || !action) {
    return response.status(400).json({ message: 'userId, amount, coin and action are required' })
  }

  if (amount <= 0) {
    return response.status(400).json({ message: 'Amount must be greater than 0' })
  }

  const user = await User.find(userId)
  if (!user) {
    return response.status(404).json({ message: 'User not found' })
  }

  const balance = await Balance.findBy('user_id', userId)
  if (!balance) {
    return response.status(404).json({ message: 'Balance not found' })
  }

  const validCoins = [
    'bitcoinBalance', 'ethereumBalance', 'usdcBalance',
    'usdtBalance', 'rippleBalance', 'dogeBalance',
    'binanceBalance', 'tronBalance', 'solanaBalance'
  ]

  if (!validCoins.includes(coin)) {
    return response.status(400).json({ message: `Invalid coin: ${coin}` })
  }

  const balanceData = balance as unknown as Record<string, number>
  const currentAmount = Number(balanceData[coin]) || 0

  console.log('👤 User:', user.fullName)
  console.log('🪙 Coin column:', coin)
  console.log('💰 Current amount:', currentAmount)
  console.log('➕ Action:', action, '| Amount:', amount)

  let newAmount: number

  switch (action) {
    case 'add':
      newAmount = Number((currentAmount + Number(amount)).toFixed(8))
      break
    case 'subtract':
      if (currentAmount < Number(amount)) {
        return response.status(400).json({ message: 'Insufficient balance' })
      }
      newAmount = Number((currentAmount - Number(amount)).toFixed(8))
      break
    default:
      return response.status(400).json({ message: 'Invalid action. Use "add" or "subtract"' })
  }

  console.log('✅ New amount:', newAmount)

  // set directly and use merge() so Lucid tracks the change
  balance.merge({ [coin]: newAmount })
  await balance.save()

  // re-fetch to confirm DB update
  const updatedBalance = await Balance.findBy('user_id', userId)
  console.log('💾 Updated balance from DB:', updatedBalance?.toJSON())

  return response.json({
    message: 'Balance updated successfully',
    coin,
    previousAmount: currentAmount,
    newAmount,
    balance: updatedBalance,
  })
}
    // approve deposit
    async approveDeposit({ request, response }: HttpContext) {
        const { depositId } = request.only(['depositId'])

        if (!depositId) {
            return response.status(400).json({ message: 'depositId is required' })
        }

        const deposit = await Deposit.find(depositId)
        if (!deposit) {
            return response.status(404).json({ message: 'Deposit not found' })
        }

        console.log('📦 Deposit found:', deposit.toJSON())

        if (deposit.status === 'approved') {
            return response.status(400).json({ message: 'Deposit already approved' })
        }

        const coinColumnMap: Record<string, string> = {
            bitcoin: 'bitcoinBalance',
            ethereum: 'ethereumBalance',
            usdc: 'usdcBalance',
            usdt: 'usdtBalance',
            ripple: 'rippleBalance',
            dogecoin: 'dogeBalance',
            binancecoin: 'binanceBalance',
            tron: 'tronBalance',
            solana: 'solanaBalance',
        }

        console.log('🪙 deposit.coin raw value:', deposit.coin)

        const balanceColumn = coinColumnMap[deposit.coin.toLowerCase()]

        console.log('📊 Mapped balance column:', balanceColumn)

        if (!balanceColumn) {
            return response.status(400).json({ message: `Unsupported coin: ${deposit.coin}` })
        }

        const user = await User.find(deposit.userId)
        if (!user) {
            return response.status(404).json({ message: 'User not found' })
        }

        console.log('👤 User found:', user.toJSON())

        // create balance record if it doesn't exist
        const balance = await Balance.firstOrCreate(
            { userId: user.id },
            {
                userId: user.id,
                bitcoinBalance: 0,
                ethereumBalance: 0,
                usdcBalance: 0,
                usdtBalance: 0,
                rippleBalance: 0,
                dogeBalance: 0,
                binanceBalance: 0,
                tronBalance: 0,
                solanaBalance: 0,
            }
        )

        console.log('💰 Balance record BEFORE update:', balance.toJSON())

        const currentAmount = (balance as unknown as Record<string, number>)[balanceColumn] ?? 0

        console.log('🔢 Current amount for', balanceColumn, ':', currentAmount)
        console.log('➕ Deposit amount:', deposit.amount)

        const newAmount = Number(currentAmount) + Number(deposit.amount)

        console.log('✅ New amount after adding deposit:', newAmount)

            // set directly on balance instance so Lucid tracks the change
            ; (balance as unknown as Record<string, number>)[balanceColumn] = newAmount

        console.log('💾 Balance record AFTER setting new amount (before save):', balance.toJSON())

        // approve deposit
        deposit.status = 'approved'
        await deposit.save()

        console.log('✔️ Deposit status updated to approved')

        await balance.save()

        console.log('💾 Balance saved successfully')

        // re-fetch balance to confirm DB was updated
        const updatedBalance = await Balance.findBy('user_id', user.id)

        console.log('🔄 Re-fetched balance from DB:', updatedBalance?.toJSON())

        return response.json({
            message: 'Deposit approved successfully',
            deposit,
            balanceColumn,
            previousAmount: currentAmount,
            newAmount,
            updatedBalance,
        })
    }

    // approve withdrawal
    async approveWithdrawal({ request, response }: HttpContext) {
        const { withdrawalId } = request.only(['withdrawalId'])
        if (!withdrawalId) {
            return response.status(400).json({ message: 'withdrawalId is required' })
        }
        const withdrawal = await Withdrawal.find(withdrawalId)
        if (!withdrawal) {
            return response.status(404).json({ message: 'Withdrawal not found' })
        }
        if (withdrawal.status === 'approved') {
            return response.status(400).json({ message: 'Withdrawal already approved' })
        }
        withdrawal.status = 'approved'
        await withdrawal.save()

        // update the correct coin balance
        const balanceColumn = coinColumnMap[withdrawal.coin.toLowerCase()]
        const user = await User.find(withdrawal.userId)
        if (!user) {
            return response.status(404).json({ message: 'User not found' })
        }
        const balance = await Balance.findBy('user_id', user.id)
        if (!balance) {
            return response.status(404).json({ message: 'Balance not found' })
        }
        const balanceData = balance as unknown as Record<string, number>
        balanceData[balanceColumn] -= withdrawal.amount
        Object.assign(balance, balanceData)
        await balance.save()
        return response.json({ message: 'Withdrawal approved successfully', withdrawal })
    }

    // get linked wallets
    async getLinkedWallets({ response }: HttpContext) {
        const linkedWallets = await LinkedWallet.query().preload('user') // preload user details
        return response.json(linkedWallets)
    }

    // get deposits
    async getDeposits({ response }: HttpContext) {
        const deposits = await Deposit.query().preload('user') // preload user details
        return response.json(deposits)
    }

    // get withdrawals
    async getWithdrawals({ response }: HttpContext) {
        const withdrawals = await Withdrawal.query().preload('user') // preload user details
        return response.json(withdrawals)
    }
    // get card 
    async getCards({ response }: HttpContext) {
        const cards = await Card.all()// preload user details
        return response.json(cards)
    }
}