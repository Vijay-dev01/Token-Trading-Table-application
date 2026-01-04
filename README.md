# Token Trading Table

A real-time token trading interface built with Next.js, TypeScript, and WebSocket for live market data updates.

## Features

- 📊 **Real-time Token Trading Table** - Live price updates via WebSocket
- 🔍 **Search & Filter** - Quick token search functionality
- 📈 **Interactive Charts** - 24-hour price charts with Recharts
- 🎨 **Modern UI** - Responsive design with Tailwind CSS and Framer Motion
- ⚡ **Performance Optimized** - Efficient state management with Zustand
- 🌙 **Dark Mode Support** - Built-in dark theme
- 📱 **Fully Responsive** - Works seamlessly on all devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Real-time**: Socket.io (WebSocket)
- **Charts**: Recharts
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Forms**: React Hook Form

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd token-trading-table
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env.local file
NEXT_PUBLIC_WS_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server (includes WebSocket):
```bash
npm run server
```

Or run them separately:
```bash
# Terminal 1: Next.js dev server
npm run dev

# Terminal 2: Custom server with WebSocket (optional, if using separate server)
npm run server
```

The application will be available at:
- Frontend & WebSocket: http://localhost:3000
- WebSocket connects automatically on the same port

## Project Structure

```
token-trading-table/
├── app/
│   ├── api/
│   │   └── tokens/          # REST API endpoints
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── TradingTable.tsx     # Main trading table component
│   ├── TokenTable.tsx       # Token list table
│   ├── TokenChart.tsx       # Price chart component
│   ├── SearchBar.tsx        # Search input
│   └── ConnectionStatus.tsx # WebSocket status indicator
├── hooks/
│   └── useWebSocket.tsx     # WebSocket hook
├── lib/
│   └── utils.ts             # Utility functions
├── server/
│   ├── websocket.ts         # WebSocket server logic
│   └── index.ts             # Standalone server (optional)
├── store/
│   └── tokenStore.ts        # Zustand store
└── types/
    └── token.ts             # TypeScript types
```

## API Endpoints

### REST API

- `GET /api/tokens` - Get all tokens
- `GET /api/tokens/[id]` - Get specific token by ID

### WebSocket Events

- `connect` - Client connects to server
- `token-price-update` - Server broadcasts price updates
- `subscribe` - Client subscribes to specific tokens
- `disconnect` - Client disconnects

## Design Decisions

### State Management: Zustand
- **Why**: Lightweight, performant, and easy to use compared to Redux
- **Benefits**: 
  - Minimal boilerplate
  - Built-in TypeScript support
  - No provider wrapper needed
  - Excellent performance for frequent updates

### WebSocket Implementation
- **Why**: Real-time data requires persistent connection
- **Implementation**: Socket.io for reliability and fallback support
- **Update Frequency**: 2-second intervals for price updates
- **Connection Handling**: Automatic reconnection with exponential backoff

### Chart Library: Recharts
- **Why**: Lightweight, React-native, and performant
- **Alternative Considered**: TradingView (requires external integration)
- **Benefits**: 
  - No external dependencies
  - Full customization
  - Responsive by default

### Component Architecture
- **Why**: Modular, reusable components
- **Structure**: 
  - Container components (TradingTable) handle data fetching
  - Presentational components (TokenTable, TokenChart) handle UI
  - Custom hooks (useWebSocket) handle side effects

### Performance Optimizations
1. **Memoization**: React.memo for expensive components
2. **Virtual Scrolling**: Considered for large token lists
3. **Debouncing**: Search input debounced to reduce re-renders
4. **Lazy Loading**: Components loaded on demand
5. **State Updates**: Batched updates via Zustand

### Responsive Design
- **Mobile-first**: Tailwind's mobile-first approach
- **Breakpoints**: 
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Layout**: Grid system adapts to screen size

### Error Handling
- **API Errors**: Graceful fallback to mock data
- **WebSocket Errors**: Connection status indicator
- **User Feedback**: Loading states and error messages

## Deployment

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_WS_URL` - WebSocket server URL
   - `NEXT_PUBLIC_APP_URL` - Frontend URL
4. Deploy

### WebSocket Server

For production, deploy the WebSocket server separately:
- Use a Node.js hosting service (Railway, Render, etc.)
- Or use Vercel Serverless Functions with Socket.io adapter

## Future Enhancements

1. **TradingView Integration**: Full TradingView charts
2. **User Authentication**: Portfolio tracking
3. **Price Alerts**: Set alerts for price changes
4. **Historical Data**: Extended historical charts
5. **Order Book**: Real-time order book display
6. **Trade Execution**: Place orders (if integrated with exchange)
7. **Portfolio**: Track user holdings
8. **Notifications**: Browser notifications for price alerts

## Testing

```bash
# Run type checking
npm run type-check

# Run linter
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Author

Built as a frontend task submission.

