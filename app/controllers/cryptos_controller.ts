// app/controllers/crypto_controller.ts
import type { HttpContext } from '@adonisjs/core/http'

let cachedData: any = null
let lastFetched: number = 0
const CACHE_TTL = 60 * 1000 // 60 seconds

export default class CryptoController {
  async index({ response }: HttpContext) {
    const now = Date.now()

    if (cachedData && (now - lastFetched) < CACHE_TTL) {
      return response.json(cachedData)
    }

    try {
      const ids = [
        'bitcoin',
        'ethereum',
        'tether',
        'ripple',        // XRP
        'solana',        // SOL
        'binancecoin',   // BNB
        'usd-coin',      // USDC 
        'tron',          // TRX
        'dogecoin',      // DOGE
      ].join(',')

      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets` +
        `?vs_currency=usd&order=market_cap_desc&per_page=100&page=1` +
        `&ids=${ids}&price_change_percentage=24h`
      )

      if (res.status === 429) {
        if (cachedData) return response.json(cachedData)
        return response.status(429).json({ error: 'Rate limited, try again shortly' })
      }

      const data = await res.json()
      cachedData = data
      lastFetched = now

      return response.json(data)

    } catch (error) {
      if (cachedData) return response.json(cachedData)
      return response.status(500).json({ error: 'Failed to fetch crypto data' })
    }
  }
}