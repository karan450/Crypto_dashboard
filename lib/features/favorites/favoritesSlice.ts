import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  list: string[]
}

const getInitialFavorites = (): string[] => {
  if (typeof window !== 'undefined') {
    return JSON.parse(localStorage.getItem('crypto-favorites') || '[]')
  }
  return []
}

const initialState: FavoritesState = {
  list: getInitialFavorites()
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const index = state.list.indexOf(action.payload)
      if (index >= 0) {
        state.list.splice(index, 1)
      } else {
        state.list.push(action.payload)
      }
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('crypto-favorites', JSON.stringify(state.list))
      }
    }
  }
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer