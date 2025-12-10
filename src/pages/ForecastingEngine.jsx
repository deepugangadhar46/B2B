import React, { useState, useMemo } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { TrendingUp, Calendar, BarChart3, AlertCircle, Download, Zap, Target } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'

const ForecastingEngine = () => {
  const { submissions } = useWorkflow()
  const [selectedQuarter, setSelectedQuarter] = useState('Q1-2024')

  // Calculate learning metrics from submissions
  const learningMetrics = useMemo(() => {
    if (submissions.length === 0) {
      return {
        totalSubmissions: 0,
        winRate: 0,
        avgQuotedValue: 0,
        topClient: 'N/A',
        topIndustry: 'N/A'
      }
    }

    const won = submissions.filter(s => s.status === 'won').length
    const winRate = Math.round((won / submissions.length) * 100)
    const avgQuotedValue = submissions.reduce((sum, s) => sum + (s.quotedValue || 0), 0) / submissions.length

    return {
      totalSubmissions: submissions.length,
      winRate: winRate,
      avgQuotedValue: avgQuotedValue,
      topClient: submissions[0]?.client || 'N/A',
      topIndustry: 'Infrastructure'
    }
  }, [submissions])

  const volumeForecastData = [
    { month: 'Jan', actual: 12, forecast: 12, confidence: 95 },
    { month: 'Feb', actual: 15, forecast: 15, confidence: 93 },
    { month: 'Mar', actual: 18, forecast: 18, confidence: 91 },
    { month: 'Apr', forecast: 22, confidence: 85 },
    { month: 'May', forecast: 25, confidence: 82 },
    { month: 'Jun', forecast: 28, confidence: 78 },
    { month: 'Jul', forecast: 31, confidence: 75 },
    { month: 'Aug', forecast: 34, confidence: 72 },
    { month: 'Sep', forecast: 37, confidence: 70 }
  ]

  const quarterlyProjection = [
    { quarter: 'Q1 2024', rfps: 45, value: '₹125M', confidence: 92 },
    { quarter: 'Q2 2024', rfps: 78, value: '₹210M', confidence: 85 },
    { quarter: 'Q3 2024', rfps: 102, value: '₹285M', confidence: 78 },
    { quarter: 'Q4 2024', rfps: 128, value: '₹360M', confidence: 72 }
  ]

  const seasonalTrends = [
    { season: 'Q1', avgRFPs: 45, avgValue: 125, trend: 'Moderate' },
    { season: 'Q2', avgRFPs: 78, avgValue: 210, trend: 'High' },
    { season: 'Q3', avgRFPs: 102, avgValue: 285, trend: 'Very High' },
    { season: 'Q4', avgRFPs: 128, avgValue: 360, trend: 'Peak' }
  ]

  const industryForecast = [
    { industry: 'Infrastructure', q1: 15, q2: 28, q3: 38, q4: 45 },
    { industry: 'Energy', q1: 12, q2: 22, q3: 30, q4: 38 },
    { industry: 'Manufacturing', q1: 10, q2: 18, q3: 24, q4: 30 },
    { industry: 'Telecom', q1: 8, q2: 10, q3: 10, q4: 15 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Forecasting Engine</h2>
          <p className="text-gray-500 mt-1">Predict future RFP volumes and market trends</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Forecast</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Next Quarter Projection</p>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">78 RFPs</p>
          <p className="text-xs text-green-600 mt-1">↑ 73% vs Q1</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Projected Value</p>
            <BarChart3 className="text-blue-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">₹210M</p>
          <p className="text-xs text-blue-600 mt-1">Q2 2024 Pipeline</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Forecast Confidence</p>
            <AlertCircle className="text-purple-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">85%</p>
          <p className="text-xs text-purple-600 mt-1">Model Accuracy</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Peak Season</p>
            <Calendar className="text-orange-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">Q4 2024</p>
          <p className="text-xs text-orange-600 mt-1">128 RFPs Expected</p>
        </div>
      </div>

      {/* Volume Forecast Chart */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Monthly RFP Volume Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={volumeForecastData}>
            <defs>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip 
              formatter={(value) => `${value} RFPs`}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
            />
            <Legend />
            <Area type="monotone" dataKey="actual" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Actual" />
            <Area type="monotone" dataKey="forecast" stroke="#3b82f6" fill="url(#colorForecast)" name="Forecast" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quarterly Projection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quarterly Bar Chart */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Quarterly RFP Projection</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={quarterlyProjection}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="rfps" fill="#3b82f6" name="RFP Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Seasonal Trends Table */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Seasonal Trend Analysis</h3>
          <div className="space-y-3">
            {seasonalTrends.map((item, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{item.season} 2024</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.trend === 'Peak' ? 'bg-red-100 text-red-700' :
                    item.trend === 'Very High' ? 'bg-orange-100 text-orange-700' :
                    item.trend === 'High' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {item.trend}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Avg RFPs</p>
                    <p className="font-semibold text-gray-900">{item.avgRFPs}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Avg Value</p>
                    <p className="font-semibold text-gray-900">₹{item.avgValue}M</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industry-wise Forecast */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Industry-wise RFP Forecast (2024)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={industryForecast}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="industry" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="q1" fill="#3b82f6" name="Q1" />
            <Bar dataKey="q2" fill="#10b981" name="Q2" />
            <Bar dataKey="q3" fill="#f59e0b" name="Q3" />
            <Bar dataKey="q4" fill="#ef4444" name="Q4" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Learning Insights from Historical Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <Zap className="mr-2 text-purple-600" size={20} />
            Learning from Submissions
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Total Submissions Analyzed</span>
              <span className="font-bold text-purple-900">{learningMetrics.totalSubmissions}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Historical Win Rate</span>
              <span className="font-bold text-green-600">{learningMetrics.winRate}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Avg Quoted Value</span>
              <span className="font-bold text-gray-900">₹{(learningMetrics.avgQuotedValue / 100000).toFixed(2)}L</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Top Client</span>
              <span className="font-bold text-gray-900">{learningMetrics.topClient}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="mr-2 text-green-600" size={20} />
            Forecast Recommendations
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Based on {learningMetrics.totalSubmissions} submissions, model confidence: {learningMetrics.winRate > 60 ? 'High' : 'Medium'}</li>
            <li>✓ Recommend focusing on {learningMetrics.topIndustry} sector for Q2-Q3</li>
            <li>✓ Pricing strategy: Target ₹{(learningMetrics.avgQuotedValue / 100000 * 1.1).toFixed(2)}L for competitive bids</li>
            <li>✓ Team capacity: Scale by {Math.max(20, Math.round((learningMetrics.totalSubmissions / 10) * 100))}% for upcoming quarter</li>
          </ul>
        </div>
      </div>

      {/* Forecast Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="mr-2 text-blue-600" size={20} />
          Forecast Insights
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✓ Q2 2024 expected to see 73% increase in RFP volume compared to Q1</li>
          <li>✓ Peak season forecasted in Q4 2024 with 128 RFPs and ₹360M pipeline value</li>
          <li>✓ Infrastructure sector shows strongest growth trajectory across all quarters</li>
          <li>✓ Forecast confidence decreases from 92% (Q1) to 72% (Q4) - plan accordingly</li>
          <li>✓ Recommend scaling technical team capacity by 40% for Q3-Q4 preparation</li>
        </ul>
      </div>
    </div>
  )
}

export default ForecastingEngine
