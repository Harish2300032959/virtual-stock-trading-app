import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { portfolioApi } from '@/api/portfolio'
import { stocksApi } from '@/api/stocks'
import { INITIAL_CASH } from '@/utils/constants'
import type { Portfolio, Order, PortfolioContextType, Holding } from '@/types'

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined)

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [portfolio, setPortfolio] = useState<Portfolio>({
    totalValue: INITIAL_CASH,
    totalCost: INITIAL_CASH,
    totalGainLoss: 0,
    totalGainLossPercent: 0,
    cash: INITIAL_CASH,
    holdings: [],
  })
  const [orders, setOrders] = useState<Order[]>([])

  const refreshPortfolio = async () => {
    try {
      const portfolioData = await portfolioApi.getPortfolio()
      const ordersData = await portfolioApi.getOrders()

      // Update holdings with current prices
      const updatedHoldings = await Promise.all(
        portfolioData.holdings.map(async (holding) => {
          try {
            const quote = await stocksApi.getQuote(holding.symbol)
            const totalValue = holding.quantity * quote.price
            const gainLoss = totalValue - holding.quantity * holding.averagePrice
            const gainLossPercent = (gainLoss / (holding.quantity * holding.averagePrice)) * 100

            return {
              ...holding,
              currentPrice: quote.price,
              totalValue,
              gainLoss,
              gainLossPercent,
            }
          } catch {
            return holding
          }
        })
      )

      const totalValue = updatedHoldings.reduce((sum, h) => sum + h.totalValue, 0) + portfolioData.cash
      const totalCost = updatedHoldings.reduce((sum, h) => sum + h.quantity * h.averagePrice, 0) + INITIAL_CASH - portfolioData.cash
      const totalGainLoss = totalValue - totalCost
      const totalGainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0

      setPortfolio({
        ...portfolioData,
        holdings: updatedHoldings,
        totalValue,
        totalCost,
        totalGainLoss,
        totalGainLossPercent,
      })
      setOrders(ordersData)
    } catch (error) {
      console.error('Failed to refresh portfolio:', error)
    }
  }

  useEffect(() => {
    refreshPortfolio()
  }, [])

  const buyStock = async (symbol: string, quantity: number, price: number) => {
    try {
      const order = await portfolioApi.buyStock(symbol, quantity, price)
      const transactionCost = quantity * price

      if (portfolio.cash < transactionCost) {
        throw new Error('Insufficient funds')
      }

      // Update portfolio
      const existingHolding = portfolio.holdings.find((h) => h.symbol === symbol)
      let updatedHoldings: Holding[]

      if (existingHolding) {
        const newQuantity = existingHolding.quantity + quantity
        const newAveragePrice =
          (existingHolding.quantity * existingHolding.averagePrice + transactionCost) / newQuantity

        updatedHoldings = portfolio.holdings.map((h) =>
          h.symbol === symbol
            ? {
                ...h,
                quantity: newQuantity,
                averagePrice: newAveragePrice,
                totalValue: newQuantity * price,
              }
            : h
        )
      } else {
        const quote = await stocksApi.getQuote(symbol)
        updatedHoldings = [
          ...portfolio.holdings,
          {
            symbol,
            companyName: quote.symbol, // Would be fetched from API
            quantity,
            averagePrice: price,
            currentPrice: price,
            totalValue: quantity * price,
            gainLoss: 0,
            gainLossPercent: 0,
          },
        ]
      }

      const newCash = portfolio.cash - transactionCost
      const portfolioTotalValue = updatedHoldings.reduce((sum, h) => sum + h.totalValue, 0) + newCash
      const portfolioTotalCost = updatedHoldings.reduce((sum, h) => sum + h.quantity * h.averagePrice, 0) + INITIAL_CASH - newCash
      const portfolioGainLoss = portfolioTotalValue - portfolioTotalCost
      const portfolioGainLossPercent = portfolioTotalCost > 0 ? (portfolioGainLoss / portfolioTotalCost) * 100 : 0

      setPortfolio({
        ...portfolio,
        holdings: updatedHoldings,
        cash: newCash,
        totalValue: portfolioTotalValue,
        totalCost: portfolioTotalCost,
        totalGainLoss: portfolioGainLoss,
        totalGainLossPercent: portfolioGainLossPercent,
      })
      setOrders([order, ...orders])
    } catch (error) {
      console.error('Failed to buy stock:', error)
      throw error
    }
  }

  const sellStock = async (symbol: string, quantity: number, price: number) => {
    try {
      const holding = portfolio.holdings.find((h) => h.symbol === symbol)
      if (!holding || holding.quantity < quantity) {
        throw new Error('Insufficient shares')
      }

      const order = await portfolioApi.sellStock(symbol, quantity, price)
      const transactionValue = quantity * price

      const newQuantity = holding.quantity - quantity
      const updatedHoldings =
        newQuantity === 0
          ? portfolio.holdings.filter((h) => h.symbol !== symbol)
          : portfolio.holdings.map((h) =>
              h.symbol === symbol
                ? {
                    ...h,
                    quantity: newQuantity,
                    totalValue: newQuantity * price,
                  }
                : h
            )

      const newCash = portfolio.cash + transactionValue
      const portfolioTotalValue = updatedHoldings.reduce((sum, h) => sum + h.totalValue, 0) + newCash
      const portfolioTotalCost = updatedHoldings.reduce((sum, h) => sum + h.quantity * h.averagePrice, 0) + INITIAL_CASH - newCash
      const portfolioGainLoss = portfolioTotalValue - portfolioTotalCost
      const portfolioGainLossPercent = portfolioTotalCost > 0 ? (portfolioGainLoss / portfolioTotalCost) * 100 : 0

      setPortfolio({
        ...portfolio,
        holdings: updatedHoldings,
        cash: newCash,
        totalValue: portfolioTotalValue,
        totalCost: portfolioTotalCost,
        totalGainLoss: portfolioGainLoss,
        totalGainLossPercent: portfolioGainLossPercent,
      })
      setOrders([order, ...orders])
    } catch (error) {
      console.error('Failed to sell stock:', error)
      throw error
    }
  }

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        buyStock,
        sellStock,
        orders,
        refreshPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = (): PortfolioContextType => {
  const context = useContext(PortfolioContext)
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider')
  }
  return context
}

