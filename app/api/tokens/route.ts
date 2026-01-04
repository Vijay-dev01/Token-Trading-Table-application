import { NextResponse } from 'next/server'
import { Token } from '@/types/token'

// Mock token data generator
function generateMockTokens(): Token[] {
  const tokens: Array<{ symbol: string; name: string; basePrice: number }> = [
    { symbol: 'BTC', name: 'Bitcoin', basePrice: 45000 },
    { symbol: 'ETH', name: 'Ethereum', basePrice: 2800 },
    { symbol: 'BNB', name: 'Binance Coin', basePrice: 350 },
    { symbol: 'SOL', name: 'Solana', basePrice: 120 },
    { symbol: 'ADA', name: 'Cardano', basePrice: 0.55 },
    { symbol: 'XRP', name: 'Ripple', basePrice: 0.65 },
    { symbol: 'DOT', name: 'Polkadot', basePrice: 7.5 },
    { symbol: 'DOGE', name: 'Dogecoin', basePrice: 0.08 },
    { symbol: 'AVAX', name: 'Avalanche', basePrice: 38 },
    { symbol: 'MATIC', name: 'Polygon', basePrice: 0.95 },
  ]

  return tokens.map((token) => {
    const variance = (Math.random() - 0.5) * 0.1 // ±5% variance
    const price = token.basePrice * (1 + variance)
    const change24h = (Math.random() - 0.5) * price * 0.2 // ±10% change
    const changePercent24h = (change24h / price) * 100
    const volume24h = Math.random() * 1000000000 + 100000000
    const marketCap = price * (1000000 + Math.random() * 10000000)

    return {
      id: token.symbol.toLowerCase(),
      symbol: token.symbol,
      name: token.name,
      price: Number(price.toFixed(8)),
      change24h: Number(change24h.toFixed(8)),
      changePercent24h: Number(changePercent24h.toFixed(2)),
      volume24h: Number(volume24h.toFixed(2)),
      marketCap: Number(marketCap.toFixed(2)),
      high24h: Number((price * 1.15).toFixed(8)),
      low24h: Number((price * 0.85).toFixed(8)),
      lastUpdated: Date.now(),
    }
  })
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    const tokens = generateMockTokens()

    return NextResponse.json(tokens, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('Error generating tokens:', error)
    return NextResponse.json({ error: 'Failed to fetch tokens' }, { status: 500 })
  }
}

