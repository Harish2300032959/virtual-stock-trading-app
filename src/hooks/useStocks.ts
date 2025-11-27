import { useState, useEffect } from 'react'
import { stocksApi } from '@/api/stocks'
import { POLLING_INTERVAL } from '@/utils/constants'
import type { Stock } from '@/types'

export const useStocks = () => {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchStocks = async () => {
    try {
      setError(null)
      const data = await stocksApi.getAllStocks()
      setStocks(data)
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch stocks'))
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStocks()

    const interval = setInterval(fetchStocks, POLLING_INTERVAL)

    return () => clearInterval(interval)
  }, [])

  return { stocks, loading, error, refetch: fetchStocks }
}

