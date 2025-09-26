'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import useWebSocket from '../../lib/hooks/useWebSocket'

const cryptoMap: Record<string, string> = {
  'btc': 'Bitcoin',
  'eth': 'Ethereum', 
  'bnb': 'Binance Coin',
  'ada': 'Cardano',
  'sol': 'Solana',
  'doge': 'Dogecoin'
}

export default function WebSocketFeed() {
  const { isConnected, prices } = useWebSocket()
  const [selectedSymbol, setSelectedSymbol] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(Date.now())
    }, 1000)
    
    return () => clearInterval(interval)
  }, [])

  const handleSymbolSelect = (symbol: string) => {
    setSelectedSymbol(symbol)
    setShowModal(true)
  }

  const currentPrice = selectedSymbol ? prices[selectedSymbol] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6 mx-4"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-teal-400">Real-Time Crypto Prices</h2>
        <motion.div
          className={`flex items-center gap-2 ${isConnected ? 'text-green-400' : 'text-red-400'}`}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          {isConnected ? 'Live' : 'Offline'}
        </motion.div>
      </div>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {Object.keys(cryptoMap).map(symbol => (
          <motion.button
            key={symbol}
            onClick={() => handleSymbolSelect(symbol)}
            className="px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
            whileHover={{ scale: 1.05, boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {cryptoMap[symbol]}
          </motion.button>
        ))}
      </motion.div>

      <div className="space-y-2">
        {Object.keys(cryptoMap).map(symbol => (
          <motion.div
            key={symbol}
            className="flex justify-between items-center p-2 bg-gray-900 rounded-lg"
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="font-medium text-gray-100">{cryptoMap[symbol]}</span>
            <motion.span
              className="text-green-400 font-bold"
              animate={{ opacity: [0.7, 1], transition: { duration: 0.5, repeat: Infinity, repeatType: 'reverse' } }}
            >
              ${prices[symbol] || '--'}
            </motion.span>
          </motion.div>
        ))}
      </div>

      {showModal && selectedSymbol && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-700"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-teal-400">Live: {cryptoMap[selectedSymbol]}</h3>
              <motion.button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-100 text-xl"
                whileHover={{ scale: 1.3, rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                ×
              </motion.button>
            </div>
            
            <div className="text-center py-6">
              <motion.div
                className="text-4xl font-bold text-green-400 mb-2"
                animate={{ y: [0, -5, 0], transition: { duration: 0.8, repeat: Infinity } }}
              >
                ${currentPrice || 'Loading...'}
              </motion.div>
              <div className="text-sm text-gray-400">
                Last update: {new Date().toLocaleTimeString()}
              </div>
              <div className="text-xs text-gray-500 mt-1">Updates continuously</div>
            </div>

            <motion.div
              className="mt-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}