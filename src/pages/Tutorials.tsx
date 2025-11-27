import { Card } from '@/components/Card'

export const Tutorials = () => {
  const tutorials = [
    {
      title: 'Getting Started with Virtual Trading',
      description:
        'Learn the basics of virtual stock trading, including how to buy and sell stocks, read charts, and manage your portfolio.',
      duration: '10 min',
    },
    {
      title: 'Understanding Stock Charts',
      description:
        'Master reading price charts, identifying trends, and using technical indicators to make informed trading decisions.',
      duration: '15 min',
    },
    {
      title: 'Portfolio Management',
      description:
        'Discover strategies for building a diversified portfolio, managing risk, and tracking your performance over time.',
      duration: '12 min',
    },
    {
      title: 'Market Analysis Basics',
      description:
        'Learn how to analyze market trends, understand company fundamentals, and identify potential investment opportunities.',
      duration: '20 min',
    },
    {
      title: 'Risk Management',
      description:
        'Understand the importance of risk management, setting stop-losses, and protecting your capital in volatile markets.',
      duration: '18 min',
    },
    {
      title: 'Advanced Trading Strategies',
      description:
        'Explore advanced trading strategies including day trading, swing trading, and long-term investment approaches.',
      duration: '25 min',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tutorials</h1>
        <p className="text-gray-600">
          Learn the fundamentals of stock trading and portfolio management
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutorials.map((tutorial, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-semibold">{tutorial.title}</h3>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {tutorial.duration}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{tutorial.description}</p>
            <button className="btn btn-primary mt-4 w-full">
              Start Tutorial
            </button>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Quick Tips</h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>
              Start with small positions to learn without significant risk
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>
              Diversify your portfolio across different sectors and industries
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>
              Always do your research before buying or selling stocks
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>
              Monitor your portfolio regularly but avoid making impulsive
              decisions
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>
              Use stop-loss orders to limit potential losses on your positions
            </span>
          </li>
        </ul>
      </Card>
    </div>
  )
}

