'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '@/lib/features/favorites/favoritesSlice'
import { RootState } from '@/lib/store'
import axios from 'axios'
import Link from 'next/link'
import PriceChart from './PriceChart'

interface CoinDetail {
  id: string
  name: string
  symbol: string
  market_data: {
    current_price: { usd: number }
    price_change_percentage_24h: number
    market_cap: { usd: number }
  }
  description: { en: string }
  image: { large: string }
}

interface PriceData {
  time: number
  price: number
}

export default function CoinDetail({ coinId }: { coinId: string }) {
  const dispatch = useDispatch()
  const favorites = useSelector((state: RootState) => state.favorites.list)
  const [coin, setCoin] = useState<CoinDetail | null>(null)
  const [priceData, setPriceData] = useState<PriceData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCoinData = async () => {
      try {
        setLoading(true)
        const [detailResponse, chartResponse] = await Promise.all([
          axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}`),
          axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`)
        ])
        
        setCoin(detailResponse.data)
        setPriceData(chartResponse.data.prices.map(([time, price]: [number, number]) => ({ time, price })))
      } catch (err) {
        setError('Failed to fetch coin data')
      } finally {
        setLoading(false)
      }
    }

    fetchCoinData()
  }, [coinId])

  if (loading) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-center min-h-screen text-teal-400 font-semibold"
    >
      Loading...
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
  if (!coin) return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-center min-h-screen text-gray-100 font-semibold"
    >
      Coin not found
    </motion.div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="container mx-auto px-4 py-8 max-w-4xl"
    >
      <motion.div
        initial={{ x: -50 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      >
        <Link href="/" className="inline-flex items-center text-teal-400 hover:text-teal-300 transition-colors">
          ← Back to Dashboard
        </Link>
      </motion.div>

      <motion.div
        className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6"
        initial={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <motion.img
              src={coin.image.large}
              alt={coin.name}
              className="w-16 h-16 rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-100">{coin.name}</h1>
              <span className="text-xl text-gray-400 uppercase">{coin.symbol}</span>
            </div>
          </div>
          <motion.button
            onClick={() => dispatch(toggleFavorite(coin.id))}
            className={`text-3xl ${favorites.includes(coin.id) ? 'text-yellow-400' : 'text-gray-500'} hover:scale-110`}
            whileHover={{ rotate: 180, scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {favorites.includes(coin.id) ? '★' : '☆'}
          </motion.button>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.div
            className="bg-gray-900 rounded-lg p-4"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-gray-400">Current Price</div>
            <div className="text-2xl font-bold text-gray-100">${coin.market_data.current_price.usd.toLocaleString()}</div>
          </motion.div>
          <motion.div
            className="bg-gray-900 rounded-lg p-4"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="text-gray-400">24h Change</div>
            <div className={`text-2xl font-bold ${coin.market_data.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {coin.market_data.price_change_percentage_24h.toFixed(2)}%
            </div>
          </motion.div>
          <motion.div
            className="bg-gray-900 rounded-lg p-4"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="text-gray-400">Market Cap</div>
            <div className="text-2xl font-bold text-gray-100">${coin.market_data.market_cap.usd.toLocaleString()}</div>
          </motion.div>
        </motion.div>

        <div className="mb-8">
          <motion.h2
            className="text-xl font-bold text-teal-400 mb-4"
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3 }}
          >
            7-Day Price Chart
          </motion.h2>
          <div className="bg-gray-900 rounded-lg p-6">
            <PriceChart data={priceData} />
          </div>
        </div>

        {coin.description?.en && (
          <div>
            <motion.h2
              className="text-xl font-bold text-teal-400 mb-4"
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.3 }}
            >
              About {coin.name}
            </motion.h2>
            <div 
              className="text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: coin.description.en }}
            />
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}