import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  DollarSign,
  TrendingUp,
  BarChart3,
  Zap,
  Download,
  ChevronDown
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const PricingIntelligence = () => {
  const { id } = useParams()
  const [selectedScenario, setSelectedScenario] = useState('balanced')
  const [marginPercentage, setMarginPercentage] = useState(12)

  const costBreakdown = [
    { category: 'Material Cost', amount: 45000, percentage: 60 },
    { category: 'Labour', amount: 15000, percentage: 20 },
    { category: 'Logistics', amount: 10500, percentage: 14 },
    { category: 'Overheads', amount: 4500, percentage: 6 }
  ]

  const totalCost = costBreakdown.reduce((sum, item) => sum + item.amount, 0)
  const suggestedPrice = totalCost * (1 + marginPercentage / 100)

  const scenarios = {
    aggressive: {
      name: 'Aggressive Pricing',
      margin: 5,
      description: 'Lower margin to win more bids',
      color: 'from-red-500 to-red-600'
    },
    balanced: {
      name: 'Balanced Bid',
      margin: 12,
      description: 'Optimal balance between winning and margin',
      color: 'from-green-500 to-green-600'
    },
    highMargin: {
      name: 'High-Margin Mode',
      margin: 20,
      description: 'Premium pricing for selective bids',
      color: 'from-purple-500 to-purple-600'
    }
  }

  const winProbabilityData = [
    { price: totalCost * 1.05, probability: 85, scenario: 'Aggressive' },
    { price: totalCost * 1.10, probability: 75, scenario: 'Competitive' },
    { price: totalCost * 1.12, probability: 68, scenario: 'Balanced' },
    { price: totalCost * 1.15, probability: 55, scenario: 'Premium' },
    { price: totalCost * 1.20, probability: 35, scenario: 'High-Margin' },
    { price: totalCost * 1.25, probability: 15, scenario: 'Very High' }
  ]

  const competitorAnalysis = [
    { competitor: 'Competitor A', avgPrice: totalCost * 1.18, winRate: 45 },
    { competitor: 'Competitor B', avgPrice: totalCost * 1.22, winRate: 38 },
    { competitor: 'Competitor C', avgPrice: totalCost * 1.15, winRate: 52 },
    { competitor: 'Our Bid', avgPrice: suggestedPrice, winRate: 68 }
  ]

  const currentScenario = scenarios[selectedScenario]
  const currentPrice = totalCost * (1 + currentScenario.margin / 100)
  const currentMargin = currentPrice - totalCost

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Pricing Intelligence</h2>
          <p className="text-gray-500 mt-1">Analyze costs and optimize bidding strategy</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Analysis</span>
        </button>
      </div>

      {/* Scenario Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(scenarios).map(([key, scenario]) => (
          <button
            key={key}
            onClick={() => {
              setSelectedScenario(key)
              setMarginPercentage(scenario.margin)
            }}
            className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
              selectedScenario === key
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`inline-block p-2 rounded-lg bg-gradient-to-br ${scenario.color} mb-2`}>
              <Zap className="text-white" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">{scenario.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{scenario.description}</p>
            <p className="text-lg font-bold text-primary-600 mt-2">{scenario.margin}% Margin</p>
          </button>
        ))}
      </div>

      {/* Main Pricing Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cost Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Cost Breakdown</h3>

          <div className="space-y-4 mb-6">
            {costBreakdown.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.category}</span>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹{item.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{item.percentage}%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-900">Total Cost</span>
              <span className="text-xl font-bold text-gray-900">₹{totalCost.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6 text-gray-900">Pricing Summary</h3>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Total Cost</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalCost.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Margin ({currentScenario.margin}%)</p>
              <p className="text-2xl font-bold text-green-600">₹{currentMargin.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-primary-500">
              <p className="text-sm text-gray-600 mb-1">Suggested Price</p>
              <p className="text-3xl font-bold text-primary-600">₹{currentPrice.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Margin Slider</p>
              <input
                type="range"
                min="0"
                max="30"
                value={marginPercentage}
                onChange={(e) => setMarginPercentage(parseInt(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-gray-500 mt-2">{marginPercentage}% margin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Win Probability Chart */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Win Probability at Different Prices</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={winProbabilityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="price"
              tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
            />
            <YAxis label={{ value: 'Win Probability (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              formatter={(value) => `${value}%`}
              labelFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="probability"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 7 }}
              name="Win Probability"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Competitor Analysis */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Competitive Pricing Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={competitorAnalysis}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="competitor" />
            <YAxis yAxisId="left" label={{ value: 'Price (₹)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Win Rate (%)', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="avgPrice" fill="#3b82f6" name="Average Price" />
            <Bar yAxisId="right" dataKey="winRate" fill="#10b981" name="Win Rate %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-500 rounded-lg">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Pricing Recommendation</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Current scenario ({currentScenario.name}) offers {currentScenario.margin}% margin</li>
              <li>✓ Estimated win probability: ~68% at this price point</li>
              <li>✓ Competitor average: ₹{(competitorAnalysis[0].avgPrice + competitorAnalysis[1].avgPrice) / 2 | 0}</li>
              <li>✓ Our bid is {((currentPrice / ((competitorAnalysis[0].avgPrice + competitorAnalysis[1].avgPrice) / 2)) * 100 - 100).toFixed(1)}% vs competitor average</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingIntelligence
