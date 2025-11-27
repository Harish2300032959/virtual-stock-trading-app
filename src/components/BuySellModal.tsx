import { useState, useEffect } from 'react'
import { formatCurrency } from '@/utils/format'
import type { Stock } from '@/types'

interface BuySellModalProps {
  isOpen: boolean
  onClose: () => void
  stock: Stock | null
  type: 'buy' | 'sell'
  onConfirm: (quantity: number) => Promise<void>
  availableCash?: number
  availableShares?: number
}

export const BuySellModal = ({
  isOpen,
  onClose,
  stock,
  type,
  onConfirm,
  availableCash = 0,
  availableShares = 0,
}: BuySellModalProps) => {
  const [quantity, setQuantity] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) {
      setQuantity('')
      setError('')
    }
  }, [isOpen])

  if (!isOpen || !stock) return null

  const qty = parseFloat(quantity) || 0
  const totalCost = qty * stock.price
  const maxQuantity =
    type === 'buy'
      ? Math.floor(availableCash / stock.price)
      : availableShares

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (qty <= 0) {
      setError('Quantity must be greater than 0')
      return
    }

    if (qty > maxQuantity) {
      setError(
        `Insufficient ${type === 'buy' ? 'cash' : 'shares'}. Maximum: ${maxQuantity}`
      )
      return
    }

    setLoading(true)
    try {
      await onConfirm(qty)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transaction failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {type === 'buy' ? 'Buy' : 'Sell'} {stock.symbol}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">{stock.companyName}</p>
          <p className="text-lg font-semibold mt-1">
            {formatCurrency(stock.price)} per share
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              max={maxQuantity}
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="input"
              placeholder="Enter quantity"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Max: {maxQuantity} shares
            </p>
          </div>

          <div className="mb-4 p-3 bg-gray-50 rounded">
            <div className="flex justify-between text-sm mb-1">
              <span>Total {type === 'buy' ? 'Cost' : 'Value'}:</span>
              <span className="font-semibold">{formatCurrency(totalCost)}</span>
            </div>
            {type === 'buy' && (
              <div className="flex justify-between text-xs text-gray-600">
                <span>Available Cash:</span>
                <span>{formatCurrency(availableCash)}</span>
              </div>
            )}
            {type === 'sell' && (
              <div className="flex justify-between text-xs text-gray-600">
                <span>Available Shares:</span>
                <span>{availableShares}</span>
              </div>
            )}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`btn flex-1 ${
                type === 'buy' ? 'btn-primary' : 'btn-success'
              }`}
              disabled={loading}
            >
              {loading ? 'Processing...' : `${type === 'buy' ? 'Buy' : 'Sell'}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

