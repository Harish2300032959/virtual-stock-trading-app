import { render, screen } from '@testing-library/react'
import { StockCard } from '../StockCard'
import type { Stock } from '@/types'

const mockStock: Stock = {
  symbol: 'AAPL',
  companyName: 'Apple Inc.',
  price: 175.43,
  change: 2.15,
  changePercent: 1.24,
  volume: 45234567,
  marketCap: 2.8e12,
  sparkline: [170, 172, 171, 173, 175, 174, 175.43],
}

describe('StockCard', () => {
  it('renders stock price', () => {
    render(<StockCard stock={mockStock} />)
    expect(screen.getByText('$175.43')).toBeInTheDocument()
  })

  it('renders green when changePercent is positive', () => {
    render(<StockCard stock={mockStock} />)
    const changeElement = screen.getByText(/\+1.24%/)
    expect(changeElement).toHaveClass('text-green-600')
  })

  it('renders red when changePercent is negative', () => {
    const negativeStock: Stock = {
      ...mockStock,
      change: -2.15,
      changePercent: -1.24,
    }
    render(<StockCard stock={negativeStock} />)
    const changeElement = screen.getByText(/-1.24%/)
    expect(changeElement).toHaveClass('text-red-600')
  })

  it('renders stock symbol and company name', () => {
    render(<StockCard stock={mockStock} />)
    expect(screen.getByText('AAPL')).toBeInTheDocument()
    expect(screen.getByText('Apple Inc.')).toBeInTheDocument()
  })

  it('calls onClick when card is clicked', () => {
    const handleClick = jest.fn()
    render(<StockCard stock={mockStock} onClick={handleClick} />)
    const card = screen.getByText('AAPL').closest('.card')
    card?.click()
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
}

