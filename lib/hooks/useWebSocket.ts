'use client'

import { useEffect, useRef, useState } from 'react'

interface Ticker {
  s: string
  c: string
}


export default function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false)
  const [prices, setPrices] = useState<Record<string, string>>({})
  const ws = useRef<WebSocket | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Use a more reliable WebSocket service
    ws.current = new WebSocket('wss://stream.binance.com:9443/ws/!ticker@arr')
    
    ws.current.onopen = () => {
      setIsConnected(true)
      console.log('Connected to Binance real-time feed')
    }

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        
        const newPrices: Record<string, string> = {}
        data.forEach((ticker: Ticker) => {
          if (ticker.s) {
            // Convert symbol from BTCUSDT to btc format
            const symbol = ticker.s.replace('USDT', '').toLowerCase()
            newPrices[symbol] = parseFloat(ticker.c).toFixed(2)
          }
        })
        
        setPrices(prev => ({ ...prev, ...newPrices }))
      } catch (error) {
        console.log('Error parsing ticker data')
      }
    }

    ws.current.onclose = () => {
      setIsConnected(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    ws.current.onerror = () => {
      setIsConnected(false)
    }

    return () => {
      if (ws.current) {
        ws.current.close()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return {
    isConnected,
    prices
  }
}