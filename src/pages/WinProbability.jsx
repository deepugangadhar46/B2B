import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  TrendingUp,
  Target,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Download
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const WinProbability = () => {
  const { id } = useParams()
  const [selectedFactor, setSelectedFactor] = useState(null)

  const winProbability = 68
  const confidenceLevel = 'High'

  const drivers = [
    {
      id: 1,
      name: 'Past Win/Loss Patterns',
      score: 75,
      description: 'Historical data shows 75% win rate in similar projects',
      impact: 'Positive',
      details: [
        '• Won 12 out of 16 similar RFPs in past 2 years',
        '• Average deal size: ₹14.2M (current: ₹12.5M)',
        '• Similar client type: Government PSU'
      ]
    },
    {
      id: 2,
      name: 'Competitor Tendencies',
      score: 82,
      description: 'Competitors rarely bid on this type of project',
      impact: 'Positive',
      details: [
        '• Only 2 major competitors in this segment',
        '• Their average bid: 18% higher than ours',
        '• Market consolidation favors us'
      ]
    },
    {
      id: 3,
      name: 'Market Segment Performance',
      score: 88,
      description: 'Infrastructure segment shows strong growth',
      impact: 'Positive',
      details: [
        '• Infrastructure spending up 23% YoY',
        '• Government projects: 45% of our revenue',
        '• Metro projects: 12% of infrastructure wins'
      ]
    },
    {
      id: 4,
      name: 'Technical Fit',
      score: 94,
      description: 'Excellent match with our product portfolio',
      impact: 'Positive',
      details: [
        '• 98% specification match',
        '• All required SKUs in stock',
        '• No custom development needed'
      ]
    },
    {
      id: 5,
      name: 'Pricing Competitiveness',
      score: 72,
      description: 'Competitive but not the lowest bid',
      impact: 'Neutral',
      details: [
        '• Our bid: ₹75.2L',
        '• Market average: ₹82.1L',
        '• Lowest expected: ₹68.5L'
      ]
    },
    {
      id: 6,
      name: 'Timeline Feasibility',
      score: 85,
      description: 'Sufficient time to prepare comprehensive response',
      impact: 'Positive',
      details: [
        '• Deadline: 21 days away',
        '• Avg preparation time: 14 days',
        '• Buffer: 7 days for review'
      ]
    }
  ]

  const historicalComparison = [
    { month: 'Jan', won: 8, lost: 4, probability: 67 },
    { month: 'Feb', won: 11, lost: 4, probability: 73 },
    { month: 'Mar', won: 14, lost: 3, probability: 82 },
    { month: 'Apr', won: 17, lost: 5, probability: 77 },
    { month: 'May', won: 20, lost: 5, probability: 80 },
    { month: 'Jun', won: 23, lost: 6, probability: 79 }
  ]

  const radarData = [
    { category: 'Technical Fit', value: 94 },
    { category: 'Pricing', value: 72 },
    { category: 'Timeline', value: 85 },
    { category: 'Market Segment', value: 88 },
    { category: 'Competitor', value: 82 },
    { category: 'Past Performance', value: 75 }
  ]

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-50'
    if (score >= 70) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getImpactColor = (impact) => {
    switch(impact) {
      case 'Positive': return 'bg-green-100 text-green-700'
      case 'Neutral': return 'bg-yellow-100 text-yellow-700'
      case 'Negative': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Win Probability & Insights</h2>
          <p className="text-gray-500 mt-1">AI-powered analysis of bid success likelihood</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Analysis</span>
        </button>
      </div>

      {/* Probability Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Gauge */}
        <div className="bg-white rounded-xl card-shadow p-8 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Win Probability</h3>
          
          <div className="relative w-48 h-48 mb-6">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Background circle */}
              <circle cx="100" cy="100" r="90" fill="none" stroke="#e5e7eb" strokeWidth="20" />
              
              {/* Progress circle */}
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="#10b981"
                strokeWidth="20"
                strokeDasharray={`${(winProbability / 100) * 565} 565`}
                strokeLinecap="round"
                transform="rotate(-90 100 100)"
              />
              
              {/* Center text */}
              <text x="100" y="95" textAnchor="middle" className="text-4xl font-bold fill-gray-900">
                {winProbability}%
              </text>
              <text x="100" y="115" textAnchor="middle" className="text-sm fill-gray-600">
                Confidence: {confidenceLevel}
              </text>
            </svg>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">Based on 6 key success factors</p>
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
              ✓ Favorable Outlook
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Metrics</h3>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Estimated Win Probability</p>
              <p className="text-3xl font-bold text-green-600">{winProbability}%</p>
              <p className="text-xs text-gray-600 mt-1">Based on historical data and current factors</p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Confidence Level</p>
              <p className="text-3xl font-bold text-blue-600">{confidenceLevel}</p>
              <p className="text-xs text-gray-600 mt-1">Based on 6 analyzed factors</p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
              <p className="text-sm text-gray-600 mb-1">Positive Factors</p>
              <p className="text-3xl font-bold text-purple-600">5</p>
              <p className="text-xs text-gray-600 mt-1">Out of 6 factors are positive</p>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <p className="text-sm text-gray-600 mb-1">Risk Level</p>
              <p className="text-3xl font-bold text-orange-600">Low</p>
              <p className="text-xs text-gray-600 mt-1">Minimal execution risks identified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Drivers */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Success Drivers Analysis</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drivers.map(driver => (
            <button
              key={driver.id}
              onClick={() => setSelectedFactor(selectedFactor?.id === driver.id ? null : driver)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedFactor?.id === driver.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{driver.name}</h4>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(driver.impact)}`}>
                  {driver.impact}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{driver.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${driver.score}%` }}
                  ></div>
                </div>
                <span className={`text-sm font-bold px-2 py-1 rounded ${getScoreColor(driver.score)}`}>
                  {driver.score}%
                </span>
              </div>

              {selectedFactor?.id === driver.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Details:</p>
                  {driver.details.map((detail, idx) => (
                    <p key={idx} className="text-xs text-gray-600 mb-1">{detail}</p>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Radar Chart */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Success Factor Radar</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="category" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Historical Comparison */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Historical Win Rate Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={historicalComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" label={{ value: 'Bids', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Win Probability (%)', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="won" fill="#10b981" name="Won" />
            <Bar yAxisId="left" dataKey="lost" fill="#ef4444" name="Lost" />
            <Line yAxisId="right" type="monotone" dataKey="probability" stroke="#3b82f6" strokeWidth={2} name="Win Probability %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-green-500 rounded-lg">
            <CheckCircle className="text-white" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-3">Recommended Strategy</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ <strong>Proceed with bid:</strong> 68% win probability indicates favorable odds</li>
              <li>✓ <strong>Leverage technical advantage:</strong> Highlight 98% spec match in proposal</li>
              <li>✓ <strong>Competitive pricing:</strong> Our bid is 8% below market average - emphasize value</li>
              <li>✓ <strong>Timeline confidence:</strong> 7-day buffer allows for quality review and refinements</li>
              <li>✓ <strong>Risk mitigation:</strong> No major execution risks - proceed with standard process</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WinProbability
