import { useState } from 'react'
import { useStocks } from '@/hooks/useStocks'
import { usePortfolio } from '@/contexts/PortfolioContext'
import { useToast } from '@/hooks/useToast'
import { Card } from '@/components/Card'
import { StockCard } from '@/components/StockCard'
import { BuySellModal } from '@/components/BuySellModal'
import { PriceChart } from '@/components/PriceChart'
import { stocksApi } from '@/api/stocks'
import type { Stock, StockHistory } from '@/types'

export const Market = () => {
  const { stocks, loading } = useStocks()
  const { portfolio, buyStock, sellStock } = usePortfolio()
  const { showToast } = useToast()
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)
  const [modalType, setModalType] = useState<'buy' | 'sell' | null>(null)
  const [chartHistory, setChartHistory] = useState<StockHistory | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const handleStockClick = async (stock: Stock) => {
    setSelectedStock(stock)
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
      setModalType(null)
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Buy failed', 'error')
    }
  }

  const handleSell = async (quantity: number) => {
    if (!selectedStock) return
    try {
      await sellStock(selectedStock.symbol, quantity, selectedStock.price)
      showToast(`Successfully sold ${quantity} shares of ${selectedStock.symbol}`, 'success')
      setModalType(null)
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Sell failed', 'error')
    }
  }

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const holding = selectedStock
    ? portfolio.holdings.find((h) => h.symbol === selectedStock.symbol)
    : null

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <input
          type="text"
          placeholder="Search stocks by symbol or company name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input"
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock List */}
        <div className="lg:col-span-2">
          <Card title="All Stocks">
            {loading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : filteredStocks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No stocks found
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredStocks.map((stock) => (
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
        </div>

        {/* Chart */}
        <div>
          <Card title={selectedStock ? `${selectedStock.symbol} Chart` : 'Select a Stock'}>
            {selectedStock && chartHistory ? (
              <div>
                <PriceChart history={chartHistory} height={300} />
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Current Price:</span>
                    <span className="font-semibold">
                      ${selectedStock.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Change:</span>
                    <span
                      className={
                        selectedStock.changePercent >= 0
                          ? 'text-green-600 font-semibold'
                          : 'text-red-600 font-semibold'
                      }
                    >
                      {selectedStock.changePercent >= 0 ? '+' : ''}
                      {selectedStock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                  {holding && (
                    <div className="mt-4 p-3 bg-gray-50 rounded">
                      <div className="text-sm font-medium mb-2">Your Holdings</div>
                      <div className="text-xs space-y-1">
                        <div className="flex justify-between">
                          <span>Quantity:</span>
                          <span>{holding.quantity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Avg Price:</span>
                          <span>${holding.averagePrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Value:</span>
                          <span>${holding.totalValue.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => setModalType('buy')}
                      className="btn btn-primary flex-1"
                    >
                      Buy
                    </button>
                    {holding && holding.quantity > 0 && (
                      <button
                        onClick={() => setModalType('sell')}
                        className="btn btn-danger flex-1"
                      >
                        Sell
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Click on a stock to view details
              </div>
            )}
          </Card>
        </div>
      </div>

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
          onConfirm={modalType === 'buy' ? handleBuy : handleSell}
          availableCash={portfolio.cash}
          availableShares={holding?.quantity || 0}
        />
      )}
    </div>
  )
}

