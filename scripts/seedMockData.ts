/**
 * Seed Mock Data Script
 * 
 * This script generates mock data for the Virtual Stock Trading App.
 * Run with: npm run seed
 */

import type { Stock, StockHistory, Portfolio, Order } from '../src/types'

// Generate random price
const randomPrice = (base: number, volatility: number = 0.02): number => {
  const change = (Math.random() - 0.5) * volatility
  return base * (1 + change)
}

// Generate sparkline data
const generateSparkline = (basePrice: number, count: number = 20): number[] => {
  let price = basePrice
  return Array.from({ length: count }, () => {
    price = randomPrice(price, 0.01)
    return Number(price.toFixed(2))
  })
}

// Generate stock history
const generateHistory = (symbol: string, basePrice: number, days: number = 30): StockHistory => {
  const data = []
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const price = randomPrice(basePrice * (1 + (Math.random() - 0.5) * 0.1))
    data.push({
      date: date.toISOString().split('T')[0],
      price: Number(price.toFixed(2)),
      volume: Math.floor(Math.random() * 10000000) + 1000000,
    })
  }

  return { symbol, data }
}

// Sample stocks
const stocks: Stock[] = [
  {
    symbol: 'AAPL',
    companyName: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 45234567,
    marketCap: 2.8e12,
    sparkline: generateSparkline(175.43),
  },
  {
    symbol: 'GOOGL',
    companyName: 'Alphabet Inc.',
    price: 142.56,
    change: -1.23,
    changePercent: -0.86,
    volume: 23456789,
    marketCap: 1.8e12,
    sparkline: generateSparkline(142.56),
  },
  {
    symbol: 'MSFT',
    companyName: 'Microsoft Corporation',
    price: 378.85,
    change: 5.67,
    changePercent: 1.52,
    volume: 34567890,
    marketCap: 2.9e12,
    sparkline: generateSparkline(378.85),
  },
  {
    symbol: 'AMZN',
    companyName: 'Amazon.com Inc.',
    price: 145.32,
    change: 0.89,
    changePercent: 0.62,
    volume: 45678901,
    marketCap: 1.5e12,
    sparkline: generateSparkline(145.32),
  },
  {
    symbol: 'TSLA',
    companyName: 'Tesla, Inc.',
    price: 248.42,
    change: -3.21,
    changePercent: -1.28,
    volume: 56789012,
    marketCap: 7.9e11,
    sparkline: generateSparkline(248.42),
  },
  {
    symbol: 'META',
    companyName: 'Meta Platforms Inc.',
    price: 312.78,
    change: 4.56,
    changePercent: 1.48,
    volume: 34567890,
    marketCap: 8.1e11,
    sparkline: generateSparkline(312.78),
  },
  {
    symbol: 'NVDA',
    companyName: 'NVIDIA Corporation',
    price: 485.23,
    change: 12.45,
    changePercent: 2.63,
    volume: 67890123,
    marketCap: 1.2e12,
    sparkline: generateSparkline(485.23),
  },
  {
    symbol: 'JPM',
    companyName: 'JPMorgan Chase & Co.',
    price: 156.78,
    change: -0.45,
    changePercent: -0.29,
    volume: 23456789,
    marketCap: 4.5e11,
    sparkline: generateSparkline(156.78),
  },
  {
    symbol: 'V',
    companyName: 'Visa Inc.',
    price: 267.89,
    change: 1.23,
    changePercent: 0.46,
    volume: 12345678,
    marketCap: 5.6e11,
    sparkline: generateSparkline(267.89),
  },
  {
    symbol: 'JNJ',
    companyName: 'Johnson & Johnson',
    price: 162.34,
    change: -0.78,
    changePercent: -0.48,
    volume: 11234567,
    marketCap: 4.3e11,
    sparkline: generateSparkline(162.34),
  },
]

// Generate histories
const histories = stocks.map((stock) => generateHistory(stock.symbol, stock.price, 30))

// Sample portfolio
const portfolio: Portfolio = {
  totalValue: 105000,
  totalCost: 100000,
  totalGainLoss: 5000,
  totalGainLossPercent: 5.0,
  cash: 50000,
  holdings: [
    {
      symbol: 'AAPL',
      companyName: 'Apple Inc.',
      quantity: 50,
      averagePrice: 170.0,
      currentPrice: 175.43,
      totalValue: 8771.5,
      gainLoss: 271.5,
      gainLossPercent: 3.19,
    },
    {
      symbol: 'MSFT',
      companyName: 'Microsoft Corporation',
      quantity: 30,
      averagePrice: 370.0,
      currentPrice: 378.85,
      totalValue: 11365.5,
      gainLoss: 265.5,
      gainLossPercent: 2.39,
    },
    {
      symbol: 'NVDA',
      companyName: 'NVIDIA Corporation',
      quantity: 20,
      averagePrice: 450.0,
      currentPrice: 485.23,
      totalValue: 9704.6,
      gainLoss: 704.6,
      gainLossPercent: 7.83,
    },
  ],
}

// Sample orders
const orders: Order[] = [
  {
    id: '1',
    symbol: 'AAPL',
    type: 'buy',
    quantity: 50,
    price: 170.0,
    status: 'completed',
    timestamp: Date.now() - 86400000 * 2,
  },
  {
    id: '2',
    symbol: 'MSFT',
    type: 'buy',
    quantity: 30,
    price: 370.0,
    status: 'completed',
    timestamp: Date.now() - 86400000 * 5,
  },
  {
    id: '3',
    symbol: 'NVDA',
    type: 'buy',
    quantity: 20,
    price: 450.0,
    status: 'completed',
    timestamp: Date.now() - 86400000 * 7,
  },
]

console.log('📊 Mock Data Generated:')
console.log(`- ${stocks.length} stocks`)
console.log(`- ${histories.length} stock histories (30 days each)`)
console.log(`- Portfolio with ${portfolio.holdings.length} holdings`)
console.log(`- ${orders.length} sample orders`)
console.log('\n✅ Seed data ready!')

// Export for use in the app
export { stocks, histories, portfolio, orders }

