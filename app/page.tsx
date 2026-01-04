'use client'

import { TradingTable } from '@/components/TradingTable'
import { WebSocketProvider } from '@/hooks/useWebSocket'

export default function Home() {
  return (
    <WebSocketProvider>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Token Trading Table
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Real-time market data and trading interface
            </p>
          </div>
          <TradingTable />
        </div>
      </main>
    </WebSocketProvider>
  )
}

