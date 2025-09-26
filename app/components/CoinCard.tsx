'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Coin {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
}

interface CoinCardProps {
  coin: Coin
  isFavorite: boolean
  onToggleFavorite: () => void
}

function CoinCard({ coin, isFavorite, onToggleFavorite }: CoinCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, type: 'spring', stiffness: 150 }}
      whileHover={{ scale: 1.03, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}
    >
      <Link href={`/coin/${coin.id}`} className="block hover:opacity-90">
        <div className="border border-gray-700 rounded-xl p-5 bg-gray-800 transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-lg text-teal-400">{coin.name}</h3>
              <span className="text-sm text-gray-400 uppercase">{coin.symbol}</span>
            </div>
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onToggleFavorite()
              }}
              className={`text-2xl ${isFavorite ? 'text-yellow-400' : 'text-gray-500'} hover:scale-110`}
              whileHover={{ rotate: 180, scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              {isFavorite ? '★' : '☆'}
            </motion.button>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Price:</span>
              <span className="font-semibold text-gray-100">${coin.current_price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">24h Change:</span>
              <span className={coin.price_change_percentage_24h >= 0 ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
                {coin.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Market Cap:</span>
              <span className="font-semibold text-gray-100">${coin.market_cap.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default memo(CoinCard)