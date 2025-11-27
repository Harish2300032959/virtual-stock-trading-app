import { apiClient } from './client'
import { mockStocks, generateStockHistory } from './mockData'
import type { Stock, StockQuote, StockHistory } from '@/types'

// Mock API handlers
export const stocksApi = {
  // Get all stocks
  getAllStocks: async (): Promise<Stock[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    
    // In a real app, this would be: return apiClient.get('/stocks').then(res => res.data)
    // For now, we'll return mock data with slight randomization
    return mockStocks.map((stock) => ({
      ...stock,
      price: stock.price + (Math.random() - 0.5) * 2,
      change: stock.change + (Math.random() - 0.5) * 0.5,
      changePercent: stock.changePercent + (Math.random() - 0.5) * 0.3,
      sparkline: stock.sparkline.map((p) => p + (Math.random() - 0.5) * 2),
    }))
  },

  // Get stock quote
  getQuote: async (symbol: string): Promise<StockQuote> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    
    const stock = mockStocks.find((s) => s.symbol === symbol)
    if (!stock) {
      throw new Error(`Stock ${symbol} not found`)
    }

    return {
      symbol: stock.symbol,
      price: stock.price + (Math.random() - 0.5) * 2,
      change: stock.change + (Math.random() - 0.5) * 0.5,
      changePercent: stock.changePercent + (Math.random() - 0.5) * 0.3,
      volume: stock.volume,
      high: stock.price * 1.02,
      low: stock.price * 0.98,
      open: stock.price * 0.99,
      previousClose: stock.price - stock.change,
      timestamp: Date.now(),
    }
  },

  // Get stock history
  getHistory: async (symbol: string, days: number = 30): Promise<StockHistory> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return generateStockHistory(symbol, days)
  },
}

