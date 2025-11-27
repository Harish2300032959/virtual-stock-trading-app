import { formatCurrency, formatPercent } from '@/utils/format'
import type { Holding } from '@/types'

interface PortfolioListProps {
  holdings: Holding[]
  onSell?: (symbol: string) => void
}

export const PortfolioList = ({ holdings, onSell }: PortfolioListProps) => {
  if (holdings.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No holdings yet. Start trading to build your portfolio!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {holdings.map((holding) => {
        const isPositive = holding.gainLoss >= 0
        return (
          <div
            key={holding.symbol}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-lg">{holding.symbol}</h4>
                <p className="text-sm text-gray-600">{holding.companyName}</p>
                <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Quantity:</span>{' '}
                    <span className="font-medium">{holding.quantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Avg Price:</span>{' '}
                    <span className="font-medium">
                      {formatCurrency(holding.averagePrice)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Current:</span>{' '}
                    <span className="font-medium">
                      {formatCurrency(holding.currentPrice)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Value:</span>{' '}
                    <span className="font-medium">
                      {formatCurrency(holding.totalValue)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right ml-4">
                <p className="text-lg font-semibold">
                  {formatCurrency(holding.totalValue)}
                </p>
                <p
                  className={`text-sm font-medium ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {formatPercent(holding.gainLossPercent)}
                </p>
                <p
                  className={`text-xs ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {formatCurrency(holding.gainLoss)}
                </p>
                {onSell && (
                  <button
                    onClick={() => onSell(holding.symbol)}
                    className="btn btn-danger mt-2 text-xs"
                  >
                    Sell
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

