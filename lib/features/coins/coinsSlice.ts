import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

interface Coin {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
}

interface CoinsState {
  list: Coin[]
  loading: boolean
  error: string | null
  searchQuery: string
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

const initialState: CoinsState = {
  list: [],
  loading: false,
  error: null,
  searchQuery: '',
  sortBy: 'market_cap',
  sortOrder: 'desc'
}

export const fetchCoins = createAsyncThunk(
  'coins/fetchCoins',
  async () => {
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=50'
    )
    return response.data
  }
)

const coinsSlice = createSlice({
  name: 'coins',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setSort: (state, action: PayloadAction<{ by: string; order: 'asc' | 'desc' }>) => {
      state.sortBy = action.payload.by
      state.sortOrder = action.payload.order
    },
    initializeCoins: (state, action: PayloadAction<Coin[]>) => {
    state.list = action.payload
    state.loading = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoins.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCoins.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchCoins.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch coins'
      })
  }
})

export const { setSearchQuery, setSort,initializeCoins } = coinsSlice.actions
export default coinsSlice.reducer