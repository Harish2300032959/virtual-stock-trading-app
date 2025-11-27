import { apiClient } from './client'
import { mockPortfolio, mockOrders } from './mockData'
import type { Portfolio, Order } from '@/types'

// Mock API handlers
export const portfolioApi = {
  // Get portfolio
  getPortfolio: async (): Promise<Portfolio> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    
    // In a real app: return apiClient.get('/portfolio').then(res => res.data)
    return { ...mockPortfolio }
  },

  // Place buy order
  buyStock: async (symbol: string, quantity: number, price: number): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    
    const order: Order = {
      id: Date.now().toString(),
      symbol,
      type: 'buy',
      quantity,
      price,
      status: 'completed',
      timestamp: Date.now(),
    }

    // In a real app: return apiClient.post('/orders', order).then(res => res.data)
    return order
  },

  // Place sell order
  sellStock: async (symbol: string, quantity: number, price: number): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    
    const order: Order = {
      id: Date.now().toString(),
      symbol,
      type: 'sell',
      quantity,
      price,
      status: 'completed',
      timestamp: Date.now(),
    }

    // In a real app: return apiClient.post('/orders', order).then(res => res.data)
    return order
  },

  // Get orders
  getOrders: async (): Promise<Order[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    
    // In a real app: return apiClient.get('/orders').then(res => res.data)
    return [...mockOrders]
  },
}

