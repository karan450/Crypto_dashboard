import { configureStore } from '@reduxjs/toolkit'
import coinsReducer from './features/coins/coinsSlice'
import favoritesReducer from './features/favorites/favoritesSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      coins: coinsReducer,
      favorites: favoritesReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']