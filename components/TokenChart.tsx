'use client'

import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Token } from '@/types/token'
import { formatPrice, formatPercentage, getPriceChangeColor, cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react'

interface TokenChartProps {
  token: Token
}

interface ChartDataPoint {
  time: string
  price: number
}

export function TokenChart({ token }: TokenChartProps) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])

  useEffect(() => {
    // Generate mock historical data for the chart
    const generateChartData = () => {
      const data: ChartDataPoint[] = []
      const now = Date.now()
      const hours = 24

      for (let i = hours; i >= 0; i--) {
        const time = new Date(now - i * 60 * 60 * 1000)
        const variance = (Math.random() - 0.5) * token.price * 0.1
        const price = token.price + variance

        data.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          price: Math.max(0, price),
        })
      }

      setChartData(data)
    }

    generateChartData()

    // Update chart data periodically
    const interval = setInterval(() => {
      const variance = (Math.random() - 0.5) * token.price * 0.05
      const newPrice = Math.max(0, token.price + variance)
      const newDataPoint: ChartDataPoint = {
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        price: newPrice,
      }

      setChartData((prev) => {
        const updated = [...prev.slice(1), newDataPoint]
        return updated
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [token])

  const isPositive = token.changePercent24h >= 0

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-slate-700">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              {token.symbol.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {token.symbol}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{token.name}</p>
            </div>
          </div>
          {isPositive ? (
            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
          ) : (
            <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {formatPrice(token.price)}
            </span>
            <span
              className={cn(
                'text-lg font-medium flex items-center gap-1',
                getPriceChangeColor(token.changePercent24h)
              )}
            >
              {isPositive ? '↑' : '↓'} {formatPercentage(token.changePercent24h)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-slate-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">24h High</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatPrice(token.high24h)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">24h Low</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatPrice(token.low24h)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatPrice(token.volume24h)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Market Cap</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatPrice(token.marketCap)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">24h Price Chart</h4>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-slate-700" />
            <XAxis
              dataKey="time"
              stroke="#6b7280"
              className="dark:stroke-slate-400"
              tick={{ fontSize: 12 }}
            />
            <YAxis
              stroke="#6b7280"
              className="dark:stroke-slate-400"
              tick={{ fontSize: 12 }}
              domain={['dataMin - 100', 'dataMax + 100']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => formatPrice(value)}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={isPositive ? '#10b981' : '#ef4444'}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

