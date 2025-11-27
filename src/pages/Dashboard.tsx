import { useState } from 'react'
import { useStocks } from '@/hooks/useStocks'
import { usePortfolio } from '@/contexts/PortfolioContext'
import { useToast } from '@/hooks/useToast'
import { Card } from '@/components/Card'
import { Table } from '@/components/Table'
import { StockCard } from '@/components/StockCard'
import { BuySellModal } from '@/components/BuySellModal'
import { PriceChart } from '@/components/PriceChart'
import { formatCurrency, formatPercent, formatTime } from '@/utils/format'
import { stocksApi } from '@/api/stocks'
import type { Stock, StockHistory } from '@/types'

export const Dashboard = () => {
  const { stocks, loading } = useStocks()
  const { portfolio, orders, buyStock, sellStock } = usePortfolio()
  const { showToast } = useToast()
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)
  const [modalType, setModalType] = useState<'buy' | 'sell' | null>(null)
  const [chartHistory, setChartHistory] = useState<StockHistory | null>(null)
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null)

  const handleStockClick = async (stock: Stock) => {
    setSelectedStock(stock)
    setSelectedSymbol(stock.symbol)
    try {
      const history = await stocksApi.getHistory(stock.symbol, 30)
      setChartHistory(history)
    } catch (error) {
      console.error('Failed to load chart history:', error)
    }
  }

  const handleBuy = async (quantity: number) => {
    if (!selectedStock) return
    try {
      await buyStock(selectedStock.symbol, quantity, selectedStock.price)
      showToast(`Successfully bought ${quantity} shares of ${selectedStock.symbol}`, 'success')
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Buy failed', 'error')
    }
  }

  const handleSell = async (quantity: number) => {
    if (!selectedStock) return
    try {
      await sellStock(selectedStock.symbol, quantity, selectedStock.price)
      showToast(`Successfully sold ${quantity} shares of ${selectedStock.symbol}`, 'success')
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Sell failed', 'error')
    }
  }

  const recentOrders = orders.slice(0, 5)
  const watchlist = stocks.slice(0, 5)
  const marketMovers = [...stocks]
    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
    .slice(0, 5)

  const holding = selectedStock
    ? portfolio.holdings.find((h) => h.symbol === selectedStock.symbol)
    : null

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-sm text-gray-600 mb-1">Total Portfolio Value</div>
          <div className="text-3xl font-bold">
            {formatCurrency(portfolio.totalValue)}
          </div>
          <div
            className={`text-sm mt-2 ${
              portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {portfolio.totalGainLoss >= 0 ? '+' : ''}
            {formatPercent(portfolio.totalGainLossPercent)}
          </div>
        </Card>

        <Card>
          <div className="text-sm text-gray-600 mb-1">Daily Gain/Loss</div>
          <div
            className={`text-3xl font-bold ${
              portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {portfolio.totalGainLoss >= 0 ? '+' : ''}
            {formatCurrency(portfolio.totalGainLoss)}
          </div>
          <div className="text-sm text-gray-600 mt-2">
            Cash: {formatCurrency(portfolio.cash)}
          </div>
        </Card>

        <Card>
          <div className="text-sm text-gray-600 mb-1">Active Holdings</div>
          <div className="text-3xl font-bold">{portfolio.holdings.length}</div>
          <div className="text-sm text-gray-600 mt-2">
            {portfolio.holdings.reduce((sum, h) => sum + h.quantity, 0)} total
            shares
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Watchlist */}
        <Card title="Watchlist">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : (
            <div className="space-y-4">
              {watchlist.map((stock) => (
                <div
                  key={stock.symbol}
                  onClick={() => handleStockClick(stock)}
                  className="cursor-pointer"
                >
                  <StockCard stock={stock} />
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Market Movers Chart */}
        <Card title="Market Movers">
          {selectedSymbol && chartHistory ? (
            <PriceChart history={chartHistory} height={250} />
          ) : (
            <div className="text-center py-8 text-gray-500">
              Click on a stock to view chart
            </div>
          )}
        </Card>
      </div>

      {/* Recent Trades */}
      <Card title="Recent Trades">
        {recentOrders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No trades yet</div>
        ) : (
          <Table headers={['Symbol', 'Type', 'Quantity', 'Price', 'Time']}>
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium">
                  {order.symbol}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.type === 'buy'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {order.type.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {order.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {formatCurrency(order.price)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatTime(new Date(order.timestamp))}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      {/* Buy/Sell Modal */}
      {selectedStock && modalType && (
        <BuySellModal
          isOpen={!!modalType}
          onClose={() => setModalType(null)}
          stock={selectedStock}
          type={modalType}
          onConfirm={modalType === 'buy' ? handleBuy : handleSell}
          availableCash={portfolio.cash}
          availableShares={holding?.quantity || 0}
        />
      )}

      {/* Action Buttons for Selected Stock */}
      {selectedStock && (
        <div className="fixed bottom-6 right-6 flex gap-3">
          <button
            onClick={() => setModalType('buy')}
            className="btn btn-primary shadow-lg"
          >
            Buy {selectedStock.symbol}
          </button>
          {holding && holding.quantity > 0 && (
            <button
              onClick={() => setModalType('sell')}
              className="btn btn-danger shadow-lg"
            >
              Sell {selectedStock.symbol}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

