export interface Token {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  changePercent24h: number
  volume24h: number
  marketCap: number
  high24h: number
  low24h: number
  lastUpdated: number
}

export interface TokenPriceUpdate {
  id: string
  price: number
  change24h: number
  changePercent24h: number
  volume24h: number
  marketCap: number
  high24h: number
  low24h: number
  timestamp: number
}

export type SortField = 'symbol' | 'price' | 'change24h' | 'volume24h' | 'marketCap'
export type SortDirection = 'asc' | 'desc'

