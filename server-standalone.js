// Standalone WebSocket server for deployment (Railway, Render, etc.)
const { createServer } = require('http')
const { Server } = require('socket.io')

const port = process.env.PORT || 3000
const allowedOrigin = process.env.ALLOWED_ORIGIN || '*'

// Token symbols and base prices
const TOKEN_SYMBOLS = ['BTC', 'ETH', 'BNB', 'SOL', 'ADA', 'XRP', 'DOT', 'DOGE', 'AVAX', 'MATIC']
const BASE_PRICES = {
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

// Create HTTP server
const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('WebSocket Server Running')
})

// Create WebSocket server
const io = new Server(server, {
  cors: {
    origin: allowedOrigin,
    methods: ['GET', 'POST'],
  },
  transports: ['websocket'],
})

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
  })

  socket.on('subscribe', (tokenIds) => {
    console.log(`Client ${socket.id} subscribed to:`, tokenIds)
  })
})

// Start broadcasting price updates
setInterval(() => {
  const updates = TOKEN_SYMBOLS.map((symbol) => {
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

server.listen(port, () => {
  console.log(`> WebSocket server running on port ${port}`)
  console.log(`> Allowed origin: ${allowedOrigin}`)
})

