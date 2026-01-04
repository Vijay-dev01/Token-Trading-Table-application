import { create } from 'zustand'
import { Token, TokenPriceUpdate, SortField, SortDirection } from '@/types/token'

interface TokenState {
  tokens: Token[]
  selectedToken: Token | null
  sortField: SortField
  sortDirection: SortDirection
  searchQuery: string
  isLoading: boolean
  error: string | null
  
  setTokens: (tokens: Token[]) => void
  updateTokenPrice: (update: TokenPriceUpdate) => void
  setSelectedToken: (token: Token | null) => void
  setSortField: (field: SortField) => void
  setSortDirection: (direction: SortDirection) => void
  setSearchQuery: (query: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  getSortedTokens: () => Token[]
  getFilteredTokens: () => Token[]
}

export const useTokenStore = create<TokenState>((set, get) => ({
  tokens: [],
  selectedToken: null,
  sortField: 'volume24h',
  sortDirection: 'desc',
  searchQuery: '',
  isLoading: false,
  error: null,

  setTokens: (tokens) => set({ tokens }),
  
  updateTokenPrice: (update) => {
    set((state) => ({
      tokens: state.tokens.map((token) =>
        token.id === update.id
          ? {
              ...token,
              price: update.price,
              change24h: update.change24h,
              changePercent24h: update.changePercent24h,
              volume24h: update.volume24h,
              marketCap: update.marketCap,
              high24h: update.high24h,
              low24h: update.low24h,
              lastUpdated: update.timestamp,
            }
          : token
      ),
    }))
  },

  setSelectedToken: (token) => set({ selectedToken: token }),
  
  setSortField: (field) => {
    const state = get()
    if (state.sortField === field) {
      set({ sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc' })
    } else {
      set({ sortField: field, sortDirection: 'desc' })
    }
  },
  
  setSortDirection: (direction) => set({ sortDirection: direction }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),

  getSortedTokens: () => {
    const { tokens, sortField, sortDirection } = get()
    const sorted = [...tokens].sort((a, b) => {
      let aValue: number | string = a[sortField]
      let bValue: number | string = b[sortField]
      
      if (sortField === 'symbol') {
        aValue = a.symbol.toLowerCase()
        bValue = b.symbol.toLowerCase()
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1
      }
      return aValue < bValue ? 1 : -1
    })
    return sorted
  },

  getFilteredTokens: () => {
    const { getSortedTokens, searchQuery } = get()
    const sorted = getSortedTokens()
    
    if (!searchQuery) return sorted
    
    const query = searchQuery.toLowerCase()
    return sorted.filter(
      (token) =>
        token.symbol.toLowerCase().includes(query) ||
        token.name.toLowerCase().includes(query)
    )
  },
}))

