import { formatCurrency, formatPercent } from '@/utils/format'
import type { Stock } from '@/types'

interface StockCardProps {
  stock: Stock
  onClick?: () => void
}

export const StockCard = ({ stock, onClick }: StockCardProps) => {
  const isPositive = stock.changePercent >= 0
  const sparklineColor = isPositive ? '#10b981' : '#ef4444'

  // Simple SVG sparkline
  const sparklinePath = stock.sparkline
    .map((price, index) => {
      const x = (index / (stock.sparkline.length - 1)) * 100
      const minPrice = Math.min(...stock.sparkline)
      const maxPrice = Math.max(...stock.sparkline)
      const range = maxPrice - minPrice || 1
      const y = 100 - ((price - minPrice) / range) * 100
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  return (
    <div
      onClick={onClick}
      className={`card cursor-pointer hover:shadow-lg transition-shadow ${
        onClick ? '' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">{stock.symbol}</h3>
          <p className="text-sm text-gray-600">{stock.companyName}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">{formatCurrency(stock.price)}</p>
          <p
            className={`text-sm font-medium ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {isPositive ? '+' : ''}
            {formatPercent(stock.changePercent)}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <svg width="100%" height="40" className="overflow-visible">
          <path
            d={sparklinePath}
            fill="none"
            stroke={sparklineColor}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="mt-2 flex justify-between text-xs text-gray-500">
        <span>Vol: {stock.volume.toLocaleString()}</span>
        <span>Mkt Cap: ${(stock.marketCap / 1e9).toFixed(1)}B</span>
      </div>
    </div>
  )
}

