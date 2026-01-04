import { Server as HTTPServer } from 'http'
import { Server as SocketIOServer, Socket } from 'socket.io'
import { TokenPriceUpdate } from '@/types/token'

// Mock token symbols
const TOKEN_SYMBOLS = ['BTC', 'ETH', 'BNB', 'SOL', 'ADA', 'XRP', 'DOT', 'DOGE', 'AVAX', 'MATIC']

// Base prices for tokens
const BASE_PRICES: Record<string, number> = {
  BTC: 45000,
  ETH: 2800,
  BNB: 350,
  SOL: 120,
  ADA: 0.55,
  XRP: 0.65,
  DOT: 7.5,
  DOGE: 0.08,
  AVAX: 38,
  MATIC: 0.95,
}

let io: SocketIOServer | null = null
let priceUpdateInterval: NodeJS.Timeout | null = null

export function initializeWebSocket(server: HTTPServer) {
  io = new SocketIOServer(server, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
    transports: ['websocket'],
  })

  io.on('connection', (socket: Socket) => {
    console.log(`Client connected: ${socket.id}`)

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`)
    })

    socket.on('subscribe', (tokenIds: string[]) => {
      console.log(`Client ${socket.id} subscribed to:`, tokenIds)
      // In a real implementation, you would track subscriptions per client
    })
  })

  // Start broadcasting price updates
  startPriceUpdates()

  return io
}

function startPriceUpdates() {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval)
  }

  // Broadcast price updates every 2 seconds
  priceUpdateInterval = setInterval(() => {
    if (!io) return

    const updates: TokenPriceUpdate[] = TOKEN_SYMBOLS.map((symbol) => {
      const basePrice = BASE_PRICES[symbol]
      const variance = (Math.random() - 0.5) * 0.02 // ±1% variance
      const newPrice = basePrice * (1 + variance)
      const change24h = (Math.random() - 0.5) * newPrice * 0.2
      const changePercent24h = (change24h / newPrice) * 100
      const volume24h = Math.random() * 1000000000 + 100000000
      const marketCap = newPrice * (1000000 + Math.random() * 10000000)

      return {
        id: symbol.toLowerCase(),
        price: Number(newPrice.toFixed(8)),
        change24h: Number(change24h.toFixed(8)),
        changePercent24h: Number(changePercent24h.toFixed(2)),
        volume24h: Number(volume24h.toFixed(2)),
        marketCap: Number(marketCap.toFixed(2)),
        high24h: Number((newPrice * 1.15).toFixed(8)),
        low24h: Number((newPrice * 0.85).toFixed(8)),
        timestamp: Date.now(),
      }
    })

    // Broadcast to all connected clients
    io.emit('token-price-update', updates)
  }, 2000)
}

export function stopPriceUpdates() {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval)
    priceUpdateInterval = null
  }
}

export function getIO(): SocketIOServer | null {
  return io
}

