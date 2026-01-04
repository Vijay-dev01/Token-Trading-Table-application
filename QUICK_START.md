# Quick Start Guide

## Prerequisites
- Node.js 18 or higher
- npm or yarn

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run server
   ```
   
   This starts both the Next.js frontend and WebSocket server on port 3000.

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Features to Test

1. **Token Table**
   - View list of tokens with real-time prices
   - Click on any token row to select it
   - Sort by clicking column headers (Price, 24h Change, Volume, Market Cap)
   - Search tokens using the search bar

2. **Real-time Updates**
   - Prices update every 2 seconds via WebSocket
   - Connection status indicator shows "Live Data" when connected
   - Watch prices change in real-time

3. **Token Chart**
   - Select a token to view its 24-hour price chart
   - See detailed token information (High, Low, Volume, Market Cap)
   - Chart updates automatically with price changes

4. **Responsive Design**
   - Resize browser window to see responsive layout
   - Mobile-friendly interface

## Troubleshooting

### WebSocket not connecting
- Ensure the server is running on port 3000
- Check browser console for connection errors
- Verify `NEXT_PUBLIC_WS_URL` environment variable if set

### No data showing
- Check browser console for API errors
- Verify REST API endpoint `/api/tokens` is accessible
- App will fallback to mock data if API fails

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (requires 18+)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## Production Deployment

### Vercel (Frontend)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### WebSocket Server
For production, deploy WebSocket server separately:
- Railway, Render, or similar Node.js hosting
- Set `NEXT_PUBLIC_WS_URL` to WebSocket server URL
- Or use Vercel Serverless Functions with Socket.io adapter

## Environment Variables

Create `.env.local` file:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WS_URL=http://localhost:3000
```

For production, update URLs accordingly.

