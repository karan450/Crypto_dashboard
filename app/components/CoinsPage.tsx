'use client'

import { useState } from 'react'
import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { fetchCoins, setSearchQuery, setSort } from '../../lib/features/coins/coinsSlice'
import { toggleFavorite } from '../../lib/features/favorites/favoritesSlice'
import { useAppDispatch, useAppSelector } from '../../lib/hooks/reduxHooks'
import CoinCard from './CoinCard'

export default function CoinsPage() {
  const dispatch = useAppDispatch()
  const { list, loading, error, searchQuery, sortBy, sortOrder } = useAppSelector((state) => state.coins)
  const [showFavorites, setShowFavorites] = useState(false)
  const favorites = useAppSelector((state) => state.favorites.list)

  useEffect(() => {
    dispatch(fetchCoins())
  }, [dispatch])

  const filteredCoins = useMemo(() => {
    let filtered = list.filter(coin =>
      coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (showFavorites) {
      filtered = filtered.filter(coin => favorites.includes(coin.id))
    }

    return filtered
  }, [list, searchQuery, showFavorites, favorites])

  const sortedCoins = useMemo(() => {
    return [...filteredCoins].sort((a, b) => {
      const multiplier = sortOrder === 'asc' ? 1 : -1
      if (sortBy === 'price') return (a.current_price - b.current_price) * multiplier
      if (sortBy === '24h_change') return (a.price_change_percentage_24h - b.price_change_percentage_24h) * multiplier
      return (a.market_cap - b.market_cap) * multiplier
    })
  }, [filteredCoins, sortBy, sortOrder])

  if (loading) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-center min-h-screen text-teal-400 font-semibold"
    >
      Loading cryptocurrencies...
    </motion.div>
  )
  if (error) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-center min-h-screen text-red-400 font-semibold"
    >
      Error: {error}
    </motion.div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="container mx-auto px-4 py-8 max-w-6xl"
    >
      {/* <div className='flex justify-between flex-wrap'> */}
      <motion.h1
        initial={{ x: -50 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
        className="text-4xl font-extrabold text-gray-100 mb-8"
      >
        Cryptocurrency Dashboard
      </motion.h1>
      <motion.button
        onClick={() => setShowFavorites(!showFavorites)}
        className={`px-6 py-3 rounded-lg font-medium transition-colors ${
          showFavorites 
            ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-600 mb-6' 
            : 'bg-gray-700 text-gray-100 hover:bg-gray-600'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {showFavorites ? `⭐ Favorites (${favorites.length})` : '⭐ Show Favorites'}
      </motion.button>
      {/* </div> */}

      
      <motion.div
        className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6 mb-8"
        initial={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <motion.input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="flex-1 px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-100 placeholder-gray-400"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          
          <div className="flex gap-2">
            <motion.select 
              value={sortBy}
              onChange={(e) => dispatch(setSort({ by: e.target.value, order: sortOrder }))}
              className="px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-100 focus:outline-none"
              whileFocus={{ scale: 1.02 }}
            >
              <option value="market_cap">Market Cap</option>
              <option value="price">Price</option>
              <option value="24h_change">24h Change</option>
            </motion.select>
            
            <motion.button
              onClick={() => dispatch(setSort({ by: sortBy, order: sortOrder === 'asc' ? 'desc' : 'asc' }))}
              className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
              whileHover={{ scale: 1.05, backgroundColor: '#0d9488' }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </motion.button>
          </div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {sortedCoins.map(coin => (
            <CoinCard 
              key={coin.id} 
              coin={coin} 
              isFavorite={favorites.includes(coin.id)}
              onToggleFavorite={() => dispatch(toggleFavorite(coin.id))}
            />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}