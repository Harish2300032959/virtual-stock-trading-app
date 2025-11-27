import { useState } from 'react'
import { usePortfolio } from '@/contexts/PortfolioContext'
import { useToast } from '@/hooks/useToast'
import { Card } from '@/components/Card'
import { PortfolioList } from '@/components/PortfolioList'
import { Table } from '@/components/Table'
import { BuySellModal } from '@/components/BuySellModal'
import { formatCurrency, formatPercent, formatTime } from '@/utils/format'
import { stocksApi } from '@/api/stocks'
import type { Stock } from '@/types'

export const Portfolio = () => {
  const { portfolio, orders, buyStock, sellStock } = usePortfolio()
  const { showToast } = useToast()
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)
  const [modalType, setModalType] = useState<'buy' | 'sell' | null>(null)

  const handleSell = (symbol: string) => {
    const holding = portfolio.holdings.find((h) => h.symbol === symbol)
    if (!holding) return

    // Get current price
    stocksApi
      .getQuote(symbol)
      .then((quote) => {
        setSelectedStock({
          symbol: quote.symbol,
          companyName: holding.companyName,
          price: quote.price,
          change: quote.change,
          changePercent: quote.changePercent,
          volume: quote.volume,
          marketCap: 0,
          sparkline: [],
        })
        setModalType('sell')
      })
      .catch((error) => {
        showToast('Failed to fetch stock price', 'error')
      })
  }

  const handleBuy = async (quantity: number) => {
    if (!selectedStock) return
    try {
      await buyStock(selectedStock.symbol, quantity, selectedStock.price)
      showToast(`Successfully bought ${quantity} shares of ${selectedStock.symbol}`, 'success')
      setModalType(null)
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Buy failed', 'error')
    }
  }

  const handleSellConfirm = async (quantity: number) => {
    if (!selectedStock) return
    try {
      await sellStock(selectedStock.symbol, quantity, selectedStock.price)
      showToast(`Successfully sold ${quantity} shares of ${selectedStock.symbol}`, 'success')
      setModalType(null)
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Sell failed', 'error')
    }
  }

  const holding = selectedStock
    ? portfolio.holdings.find((h) => h.symbol === selectedStock.symbol)
    : null

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-sm text-gray-600 mb-1">Total Value</div>
          <div className="text-2xl font-bold">
            {formatCurrency(portfolio.totalValue)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600 mb-1">Total Cost</div>
          <div className="text-2xl font-bold">
            {formatCurrency(portfolio.totalCost)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600 mb-1">Total Gain/Loss</div>
          <div
            className={`text-2xl font-bold ${
              portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {portfolio.totalGainLoss >= 0 ? '+' : ''}
            {formatCurrency(portfolio.totalGainLoss)}
          </div>
          <div
            className={`text-sm mt-1 ${
              portfolio.totalGainLossPercent >= 0
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {portfolio.totalGainLossPercent >= 0 ? '+' : ''}
            {formatPercent(portfolio.totalGainLossPercent)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600 mb-1">Available Cash</div>
          <div className="text-2xl font-bold">
            {formatCurrency(portfolio.cash)}
          </div>
        </Card>
      </div>

      {/* Holdings */}
      <Card title="Holdings">
        <PortfolioList holdings={portfolio.holdings} onSell={handleSell} />
      </Card>

      {/* Order History */}
      <Card title="Order History">
        {orders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No orders yet</div>
        ) : (
          <Table
            headers={['Symbol', 'Type', 'Quantity', 'Price', 'Total', 'Time', 'Status']}
          >
            {orders.map((order) => (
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
                <td className="px-6 py-4 whitespace-nowrap">
                  {formatCurrency(order.price * order.quantity)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatTime(new Date(order.timestamp))}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {order.status.toUpperCase()}
                  </span>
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
          onClose={() => {
            setModalType(null)
            setSelectedStock(null)
          }}
          stock={selectedStock}
          type={modalType}
          onConfirm={modalType === 'buy' ? handleBuy : handleSellConfirm}
          availableCash={portfolio.cash}
          availableShares={holding?.quantity || 0}
        />
      )}
    </div>
  )
}

