'use client'

import { motion } from 'framer-motion'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { useTokenStore } from '@/store/tokenStore'
import { Token, SortField } from '@/types/token'
import { formatPrice, formatVolume, formatPercentage, getPriceChangeColor, cn } from '@/lib/utils'

interface TokenTableProps {
  tokens: Token[]
  selectedToken: Token | null
  onSelectToken: (token: Token | null) => void
  isLoading: boolean
}

export function TokenTable({ tokens, selectedToken, onSelectToken, isLoading }: TokenTableProps) {
  const { sortField, sortDirection, setSortField } = useTokenStore()

  const handleSort = (field: SortField) => {
    setSortField(field)
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 ml-1 opacity-50" />
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-4 h-4 ml-1" />
    ) : (
      <ArrowDown className="w-4 h-4 ml-1" />
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 dark:bg-slate-700 animate-pulse rounded" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
            <tr>
              <th
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => handleSort('symbol')}
              >
                <div className="flex items-center">
                  Token
                  <SortIcon field="symbol" />
                </div>
              </th>
              <th
                className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => handleSort('price')}
              >
                <div className="flex items-center justify-end">
                  Price
                  <SortIcon field="price" />
                </div>
              </th>
              <th
                className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => handleSort('change24h')}
              >
                <div className="flex items-center justify-end">
                  24h Change
                  <SortIcon field="change24h" />
                </div>
              </th>
              <th
                className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => handleSort('volume24h')}
              >
                <div className="flex items-center justify-end">
                  24h Volume
                  <SortIcon field="volume24h" />
                </div>
              </th>
              <th
                className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => handleSort('marketCap')}
              >
                <div className="flex items-center justify-end">
                  Market Cap
                  <SortIcon field="marketCap" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
            {tokens.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  No tokens found
                </td>
              </tr>
            ) : (
              tokens.map((token, index) => (
                <TokenRow
                  key={token.id}
                  token={token}
                  isSelected={selectedToken?.id === token.id}
                  onSelect={() => onSelectToken(token)}
                  index={index}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function TokenRow({
  token,
  isSelected,
  onSelect,
  index,
}: {
  token: Token
  isSelected: boolean
  onSelect: () => void
  index: number
}) {
  return (
    <motion.tr
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.02 }}
      className={cn(
        'cursor-pointer transition-colors',
        isSelected
          ? 'bg-blue-50 dark:bg-blue-900/20'
          : 'hover:bg-gray-50 dark:hover:bg-slate-700/50'
      )}
      onClick={onSelect}
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            {token.symbol.charAt(0)}
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {token.symbol}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{token.name}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="text-sm font-medium text-gray-900 dark:text-white">
          {formatPrice(token.price)}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className={cn('text-sm font-medium', getPriceChangeColor(token.changePercent24h))}>
          {formatPercentage(token.changePercent24h)}
        </div>
        <div className={cn('text-xs', getPriceChangeColor(token.change24h))}>
          {formatPrice(token.change24h)}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="text-sm text-gray-900 dark:text-white">{formatVolume(token.volume24h)}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="text-sm text-gray-900 dark:text-white">
          {formatVolume(token.marketCap)}
        </div>
      </td>
    </motion.tr>
  )
}

