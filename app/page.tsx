'use client'

import { motion } from 'framer-motion'  
import CoinsPage from './components/CoinsPage'
import WebSocketFeed from './components/WebSocketFeed'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="space-y-8 bg-gray-900 min-h-screen p-4"
    >
      <CoinsPage />
      <WebSocketFeed />
    </motion.div>
  )
}