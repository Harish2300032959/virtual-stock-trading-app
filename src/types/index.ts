export interface Stock {
  symbol: string
  companyName: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  sparkline: number[]
}

export interface StockQuote {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume: number
  high: number
  low: number
  open: number
  previousClose: number
  timestamp: number
}

export interface StockHistory {
  symbol: string
  data: {
    date: string
    price: number
    volume: number
  }[]
}

export interface Holding {
  symbol: string
  companyName: string
  quantity: number
  averagePrice: number
  currentPrice: number
  totalValue: number
  gainLoss: number
  gainLossPercent: number
}

export interface Portfolio {
  totalValue: number
  totalCost: number
  totalGainLoss: number
  totalGainLossPercent: number
  holdings: Holding[]
  cash: number
}

export interface Order {
  id: string
  symbol: string
  type: 'buy' | 'sell'
  quantity: number
  price: number
  status: 'pending' | 'completed' | 'cancelled'
  timestamp: number
}

export interface User {
  id: string
  email: string
  name: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

export interface PortfolioContextType {
  portfolio: Portfolio
  buyStock: (symbol: string, quantity: number, price: number) => Promise<void>
  sellStock: (symbol: string, quantity: number, price: number) => Promise<void>
  orders: Order[]
  refreshPortfolio: () => Promise<void>
}

