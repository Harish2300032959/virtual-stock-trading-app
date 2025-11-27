import { Card } from '@/components/Card'
import { formatCurrency } from '@/utils/format'

export const Competitions = () => {
  const competitions = [
    {
      id: '1',
      name: 'Monthly Challenge',
      description: 'Compete with traders worldwide in this month-long competition',
      prize: 10000,
      participants: 1250,
      endDate: '2024-02-29',
      status: 'active',
    },
    {
      id: '2',
      name: 'Weekly Sprint',
      description: 'Fast-paced weekly competition with quick rewards',
      prize: 2500,
      participants: 450,
      endDate: '2024-01-15',
      status: 'active',
    },
    {
      id: '3',
      name: 'Beginner Tournament',
      description: 'Perfect for new traders to learn and compete',
      prize: 5000,
      participants: 890,
      endDate: '2024-01-31',
      status: 'active',
    },
    {
      id: '4',
      name: 'Elite Championship',
      description: 'Invitation-only competition for top performers',
      prize: 50000,
      participants: 50,
      endDate: '2024-03-31',
      status: 'upcoming',
    },
  ]

  const leaderboard = [
    { rank: 1, name: 'TraderPro2024', portfolioValue: 150000, gain: 50 },
    { rank: 2, name: 'StockMaster', portfolioValue: 145000, gain: 45 },
    { rank: 3, name: 'MarketWizard', portfolioValue: 140000, gain: 40 },
    { rank: 4, name: 'BullRunner', portfolioValue: 135000, gain: 35 },
    { rank: 5, name: 'TradeKing', portfolioValue: 130000, gain: 30 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Competitions</h1>
        <p className="text-gray-600">
          Join trading competitions and compete for prizes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {competitions.map((competition) => (
          <Card key={competition.id} className="hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold">{competition.name}</h3>
                <span
                  className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${
                    competition.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {competition.status.toUpperCase()}
                </span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">
                  {formatCurrency(competition.prize)}
                </div>
                <div className="text-xs text-gray-500">Prize Pool</div>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              {competition.description}
            </p>
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>{competition.participants} participants</span>
              <span>Ends: {new Date(competition.endDate).toLocaleDateString()}</span>
            </div>
            <button className="btn btn-primary w-full">Join Competition</button>
          </Card>
        ))}
      </div>

      <Card title="Current Leaderboard">
        <div className="space-y-3">
          {leaderboard.map((entry) => (
            <div
              key={entry.rank}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    entry.rank === 1
                      ? 'bg-yellow-400 text-yellow-900'
                      : entry.rank === 2
                      ? 'bg-gray-300 text-gray-800'
                      : entry.rank === 3
                      ? 'bg-orange-300 text-orange-900'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {entry.rank}
                </div>
                <div>
                  <div className="font-semibold">{entry.name}</div>
                  <div className="text-sm text-gray-500">
                    {formatCurrency(entry.portfolioValue)}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-600 font-semibold">+{entry.gain}%</div>
                <div className="text-xs text-gray-500">Gain</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

