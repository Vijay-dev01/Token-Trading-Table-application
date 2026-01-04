'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTokenStore } from '@/store/tokenStore'
import { useWebSocketContext } from '@/hooks/useWebSocket'
import { Token } from '@/types/token'
import { TokenTable } from './TokenTable'
import { TokenChart } from './TokenChart'
import { SearchBar } from './SearchBar'
import { ConnectionStatus } from './ConnectionStatus'
import axios from 'axios'

export function TradingTable() {
  const {
    tokens,
    selectedToken,
    setTokens,
    setSelectedToken,
    setLoading,
    setError,
    getFilteredTokens,
  } = useTokenStore()
  const { isConnected } = useWebSocketContext()
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get('/api/tokens')
        setTokens(response.data)
        setIsInitialLoad(false)
      } catch (error) {
        console.error('Error fetching tokens:', error)
        setError('Failed to fetch token data. Please try again.')
        // Fallback to mock data if API fails
        setTokens(generateMockTokens())
        setIsInitialLoad(false)
      } finally {
        setLoading(false)
      }
    }

    fetchTokens()
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchTokens, 30000)
    return () => clearInterval(interval)
  }, [setTokens, setLoading, setError])

  const filteredTokens = getFilteredTokens()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <SearchBar />
        <ConnectionStatus isConnected={isConnected} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TokenTable
            tokens={filteredTokens}
            selectedToken={selectedToken}
            onSelectToken={setSelectedToken}
            isLoading={isInitialLoad}
          />
        </div>
        <div className="lg:col-span-1">
          {selectedToken ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TokenChart token={selectedToken} />
            </motion.div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-slate-700">
              <p className="text-gray-500 dark:text-gray-400 text-center">
                Select a token to view detailed chart
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Mock data generator for fallback
function generateMockTokens(): Token[] {
  const symbols = ['BTC', 'ETH', 'BNB', 'SOL', 'ADA', 'XRP', 'DOT', 'DOGE', 'AVAX', 'MATIC']
  const names = [
    'Bitcoin',
    'Ethereum',
    'Binance Coin',
    'Solana',
    'Cardano',
    'Ripple',
    'Polkadot',
    'Dogecoin',
    'Avalanche',
    'Polygon',
  ]

  return symbols.map((symbol, index) => {
    const basePrice = 1000 + Math.random() * 50000
    const change = (Math.random() - 0.5) * 20
    const volume = Math.random() * 1000000000
    const marketCap = basePrice * (1000000 + Math.random() * 10000000)

    return {
      id: symbol.toLowerCase(),
      symbol,
      name: names[index],
      price: basePrice,
      change24h: change,
      changePercent24h: (change / basePrice) * 100,
      volume24h: volume,
      marketCap,
      high24h: basePrice * 1.1,
      low24h: basePrice * 0.9,
      lastUpdated: Date.now(),
    }
  })
}

