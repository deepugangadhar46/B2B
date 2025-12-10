import React, { useState } from 'react'
import {
  BarChart3,
  TrendingUp,
  Filter,
  Download,
  Calendar
} from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts'

const AnalyticsDashboard = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    region: 'all',
    productLine: 'all',
    bidValue: 'all',
    timeline: '6months'
  })

  const rfpVolumeData = [
    { month: 'Jan', rfps: 12, won: 8, lost: 4 },
    { month: 'Feb', rfps: 15, won: 11, lost: 4 },
    { month: 'Mar', rfps: 18, won: 14, lost: 4 },
    { month: 'Apr', rfps: 22, won: 17, lost: 5 },
    { month: 'May', rfps: 25, won: 20, lost: 5 },
    { month: 'Jun', rfps: 28, won: 23, lost: 5 }
  ]

  const winRateTrendData = [
    { month: 'Jan', winRate: 67, avgMargin: 8 },
    { month: 'Feb', winRate: 73, avgMargin: 9 },
    { month: 'Mar', winRate: 78, avgMargin: 10 },
    { month: 'Apr', winRate: 77, avgMargin: 11 },
    { month: 'May', winRate: 80, avgMargin: 12 },
    { month: 'Jun', winRate: 82, avgMargin: 13 }
  ]

  const turnaroundTimeData = [
    { week: 'W1', manual: 72, automated: 12 },
    { week: 'W2', manual: 68, automated: 10 },
    { week: 'W3', manual: 70, automated: 11 },
    { week: 'W4', manual: 71, automated: 9 },
    { week: 'W5', manual: 69, automated: 8 },
    { week: 'W6', manual: 67, automated: 7 }
  ]

  const pricingOutcomeData = [
    { bidValue: '₹5-10L', avgMargin: 8, winRate: 72 },
    { bidValue: '₹10-15L', avgMargin: 11, winRate: 68 },
    { bidValue: '₹15-20L', avgMargin: 13, winRate: 65 },
    { bidValue: '₹20-25L', avgMargin: 15, winRate: 58 },
    { bidValue: '₹25L+', avgMargin: 18, winRate: 45 }
  ]

  const regionPerformanceData = [
    { region: 'North', rfps: 45, won: 38, margin: 12 },
    { region: 'South', rfps: 38, won: 28, margin: 11 },
    { region: 'East', rfps: 32, won: 24, margin: 10 },
    { region: 'West', rfps: 52, won: 42, margin: 13 },
    { region: 'Central', rfps: 28, won: 21, margin: 9 }
  ]

  const activityHeatmapData = [
    { day: 'Mon', hour: '9AM', value: 45 },
    { day: 'Mon', hour: '12PM', value: 62 },
    { day: 'Mon', hour: '3PM', value: 58 },
    { day: 'Tue', hour: '9AM', value: 52 },
    { day: 'Tue', hour: '12PM', value: 68 },
    { day: 'Tue', hour: '3PM', value: 71 },
    { day: 'Wed', hour: '9AM', value: 48 },
    { day: 'Wed', hour: '12PM', value: 65 },
    { day: 'Wed', hour: '3PM', value: 64 },
    { day: 'Thu', hour: '9AM', value: 55 },
    { day: 'Thu', hour: '12PM', value: 72 },
    { day: 'Thu', hour: '3PM', value: 69 },
    { day: 'Fri', hour: '9AM', value: 42 },
    { day: 'Fri', hour: '12PM', value: 58 },
    { day: 'Fri', hour: '3PM', value: 51 }
  ]

  const stats = [
    { label: 'Total RFPs', value: '195', change: '+12%', color: 'from-blue-500 to-blue-600' },
    { label: 'Win Rate', value: '78%', change: '+5%', color: 'from-green-500 to-green-600' },
    { label: 'Avg Response Time', value: '9.2h', change: '-60%', color: 'from-purple-500 to-purple-600' },
    { label: 'Revenue Pipeline', value: '₹156.2M', change: '+18%', color: 'from-orange-500 to-orange-600' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-500 mt-1">Comprehensive RFP performance analytics</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Report</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <div className="flex items-center space-x-4 mb-4">
          <Filter size={20} className="text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
            <select
              value={selectedFilters.region}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, region: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Regions</option>
              <option value="north">North</option>
              <option value="south">South</option>
              <option value="east">East</option>
              <option value="west">West</option>
              <option value="central">Central</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Line</label>
            <select
              value={selectedFilters.productLine}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, productLine: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Products</option>
              <option value="cables">Cables</option>
              <option value="glands">Glands</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bid Value</label>
            <select
              value={selectedFilters.bidValue}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, bidValue: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Values</option>
              <option value="small">₹5-10L</option>
              <option value="medium">₹10-20L</option>
              <option value="large">₹20L+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timeline</label>
            <select
              value={selectedFilters.timeline}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, timeline: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl card-shadow p-6">
            <div className={`inline-block p-3 rounded-lg bg-gradient-to-br ${stat.color} mb-4`}>
              <BarChart3 className="text-white" size={24} />
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.label}</h3>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className={`text-sm font-medium mt-2 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RFP Volume */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">RFP Volume Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rfpVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="rfps" fill="#3b82f6" name="Total RFPs" />
              <Bar dataKey="won" fill="#10b981" name="Won" />
              <Bar dataKey="lost" fill="#ef4444" name="Lost" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Win Rate Trend */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Win Rate & Margin Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={winRateTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="winRate" stroke="#10b981" strokeWidth={2} name="Win Rate %" />
              <Line yAxisId="right" type="monotone" dataKey="avgMargin" stroke="#f59e0b" strokeWidth={2} name="Avg Margin %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Turnaround Time */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Response Time: Manual vs AI</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={turnaroundTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}h`} />
              <Legend />
              <Line type="monotone" dataKey="manual" stroke="#ef4444" strokeWidth={2} name="Manual (hours)" />
              <Line type="monotone" dataKey="automated" stroke="#10b981" strokeWidth={2} name="AI Automated (hours)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pricing vs Margin */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Pricing vs Margin Outcomes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="bidValue" name="Bid Value" />
              <YAxis dataKey="avgMargin" name="Avg Margin %" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Bid Outcomes" data={pricingOutcomeData} fill="#3b82f6" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Performance */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">Regional Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={regionPerformanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="region" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="rfps" fill="#3b82f6" name="Total RFPs" />
            <Bar yAxisId="left" dataKey="won" fill="#10b981" name="Won" />
            <Bar yAxisId="right" dataKey="margin" fill="#f59e0b" name="Avg Margin %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Activity Heatmap */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold mb-6">RFP Activity Heatmap (by Day & Time)</h3>
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            {/* Header Row */}
            <div className="flex">
              <div className="w-20"></div>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                <div key={day} className="w-24 text-center">
                  <p className="font-semibold text-sm text-gray-700 py-2">{day}</p>
                </div>
              ))}
            </div>

            {/* Heatmap Grid */}
            {['9AM', '12PM', '3PM'].map(hour => (
              <div key={hour} className="flex items-center">
                <div className="w-20 text-right pr-4">
                  <p className="text-sm font-medium text-gray-600">{hour}</p>
                </div>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
                  const value = activityHeatmapData.find(d => d.day === day && d.hour === hour)?.value || 0
                  const maxValue = 72
                  const intensity = value / maxValue
                  
                  // Color gradient from light to dark blue
                  let bgColor = '#f0f4ff'
                  if (intensity > 0.8) bgColor = '#1e40af'
                  else if (intensity > 0.6) bgColor = '#3b82f6'
                  else if (intensity > 0.4) bgColor = '#60a5fa'
                  else if (intensity > 0.2) bgColor = '#93c5fd'
                  else if (intensity > 0) bgColor = '#dbeafe'

                  const textColor = intensity > 0.6 ? 'text-white' : 'text-gray-700'

                  return (
                    <div
                      key={`${day}-${hour}`}
                      className={`w-24 h-20 m-1 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all hover:shadow-md ${textColor}`}
                      style={{ backgroundColor: bgColor }}
                      title={`${day} ${hour}: ${value} activities`}
                    >
                      <p className="font-semibold text-lg">{value}</p>
                      <p className="text-xs opacity-75">activities</p>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-3">Intensity Scale</p>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: '#dbeafe' }}></div>
                <span className="text-xs text-gray-600">Low (0-18)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: '#93c5fd' }}></div>
                <span className="text-xs text-gray-600">Medium (18-36)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: '#60a5fa' }}></div>
                <span className="text-xs text-gray-600">High (36-54)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: '#3b82f6' }}></div>
                <span className="text-xs text-gray-600">Very High (54-72)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: '#1e40af' }}></div>
                <span className="text-xs text-gray-600">Peak (72+)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-6 border border-primary-200">
        <h3 className="font-semibold text-gray-900 mb-4">Export Analytics</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-white border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium">
            Export as PDF
          </button>
          <button className="px-4 py-2 bg-white border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium">
            Export as CSV
          </button>
          <button className="px-4 py-2 bg-white border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium">
            Schedule Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
