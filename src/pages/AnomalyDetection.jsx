import React, { useState } from 'react'
import { AlertTriangle, AlertCircle, CheckCircle, TrendingDown, Flag, Download, Shield } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts'

const AnomalyDetection = () => {
  const [selectedRFP, setSelectedRFP] = useState('RFP-2024-001')
  const [filterSeverity, setFilterSeverity] = useState('all')

  const anomalies = [
    {
      id: 1,
      rfpId: 'RFP-2024-001',
      type: 'Unrealistic Specification',
      severity: 'high',
      description: 'Requested voltage rating (33kV) exceeds standard product range (11kV max)',
      riskScore: 92,
      recommendation: 'Contact client for clarification or request custom development',
      impact: 'Technical feasibility risk'
    },
    {
      id: 2,
      rfpId: 'RFP-2024-001',
      type: 'Price Anomaly',
      severity: 'medium',
      description: 'Quoted price 45% below market average for similar specifications',
      riskScore: 78,
      recommendation: 'Verify client budget constraints; may indicate budget limitations',
      impact: 'Margin compression risk'
    },
    {
      id: 3,
      rfpId: 'RFP-2024-002',
      type: 'Timeline Anomaly',
      severity: 'high',
      description: 'Delivery deadline (5 days) is unrealistic for manufacturing lead time (21 days)',
      riskScore: 88,
      recommendation: 'Negotiate extended timeline or use expedited shipping at premium cost',
      impact: 'Delivery feasibility risk'
    },
    {
      id: 4,
      rfpId: 'RFP-2024-003',
      type: 'Quantity Anomaly',
      severity: 'low',
      description: 'Ordered quantity (50,000 units) is 10x typical order size for this client',
      riskScore: 45,
      recommendation: 'Verify order quantity; may indicate data entry error or bulk purchase',
      impact: 'Inventory planning risk'
    },
    {
      id: 5,
      rfpId: 'RFP-2024-004',
      type: 'Specification Mismatch',
      severity: 'medium',
      description: 'Conflicting requirements: Requested both copper and aluminum conductors',
      riskScore: 72,
      recommendation: 'Clarify technical requirements with client procurement team',
      impact: 'Scope ambiguity risk'
    },
    {
      id: 6,
      rfpId: 'RFP-2024-005',
      type: 'Competitor Pattern',
      severity: 'medium',
      description: 'RFP specifications match competitor\'s product line exactly (99% similarity)',
      riskScore: 68,
      recommendation: 'Assess competitive positioning; may indicate pre-qualified vendor',
      impact: 'Win probability risk'
    }
  ]

  const riskDistribution = [
    { severity: 'Critical', count: 2, percentage: 8 },
    { severity: 'High', count: 8, percentage: 32 },
    { severity: 'Medium', count: 10, percentage: 40 },
    { severity: 'Low', count: 5, percentage: 20 }
  ]

  const anomalyTrends = [
    { month: 'Jan', unrealistic: 3, price: 2, timeline: 1, quantity: 1, specification: 2 },
    { month: 'Feb', unrealistic: 4, price: 3, timeline: 2, quantity: 1, specification: 2 },
    { month: 'Mar', unrealistic: 5, price: 4, timeline: 3, quantity: 2, specification: 3 },
    { month: 'Apr', unrealistic: 6, price: 5, timeline: 4, quantity: 2, specification: 3 }
  ]

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300'
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-300'
      default: return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'critical': return <AlertTriangle size={20} />
      case 'high': return <AlertCircle size={20} />
      case 'medium': return <Flag size={20} />
      case 'low': return <CheckCircle size={20} />
      default: return <Shield size={20} />
    }
  }

  const filteredAnomalies = filterSeverity === 'all' 
    ? anomalies 
    : anomalies.filter(a => a.severity === filterSeverity)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Anomaly Detection</h2>
          <p className="text-gray-500 mt-1">AI-powered risk identification and flagging system</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Report</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 card-shadow border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Critical Anomalies</p>
            <AlertTriangle className="text-red-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">2</p>
          <p className="text-xs text-red-600 mt-1">Require immediate action</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow border-l-4 border-orange-500">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">High Risk RFPs</p>
            <AlertCircle className="text-orange-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">8</p>
          <p className="text-xs text-orange-600 mt-1">32% of total RFPs</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow border-l-4 border-yellow-500">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Avg Risk Score</p>
            <TrendingDown className="text-yellow-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">72%</p>
          <p className="text-xs text-yellow-600 mt-1">Across all anomalies</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Clean RFPs</p>
            <CheckCircle className="text-green-600" size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-900">68%</p>
          <p className="text-xs text-green-600 mt-1">No anomalies detected</p>
        </div>
      </div>

      {/* Severity Filter */}
      <div className="bg-white rounded-xl p-4 card-shadow">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-gray-700">Filter by Severity:</span>
          <div className="flex space-x-2">
            {['all', 'critical', 'high', 'medium', 'low'].map(severity => (
              <button
                key={severity}
                onClick={() => setFilterSeverity(severity)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterSeverity === severity
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {severity.charAt(0).toUpperCase() + severity.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Anomalies List */}
      <div className="space-y-4">
        {filteredAnomalies.map(anomaly => (
          <div key={anomaly.id} className={`border-l-4 rounded-lg p-6 bg-white card-shadow ${getSeverityColor(anomaly.severity)}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="mt-1">{getSeverityIcon(anomaly.severity)}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{anomaly.type}</h4>
                  <p className="text-sm text-gray-600 mt-1">{anomaly.rfpId}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{anomaly.riskScore}%</p>
                <p className="text-xs text-gray-600">Risk Score</p>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-3">{anomaly.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="bg-white/50 rounded p-3">
                <p className="text-xs text-gray-600 font-medium">Impact</p>
                <p className="text-sm font-semibold text-gray-900">{anomaly.impact}</p>
              </div>
              <div className="bg-white/50 rounded p-3">
                <p className="text-xs text-gray-600 font-medium">Recommendation</p>
                <p className="text-sm font-semibold text-gray-900">{anomaly.recommendation}</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-white/70 rounded hover:bg-white transition-colors font-medium">
                Review Details
              </button>
              <button className="px-3 py-1 text-sm bg-white/70 rounded hover:bg-white transition-colors font-medium">
                Flag for Team
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Risk Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="severity" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" name="Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Anomaly Trends (Last 4 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={anomalyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="unrealistic" fill="#ef4444" name="Unrealistic Specs" />
              <Bar dataKey="price" fill="#f59e0b" name="Price Anomaly" />
              <Bar dataKey="timeline" fill="#3b82f6" name="Timeline" />
              <Bar dataKey="specification" fill="#8b5cf6" name="Specification" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Shield className="mr-2 text-red-600" size={20} />
          Risk Mitigation Recommendations
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✓ Implement automated client communication for high-risk RFPs (80%+ risk score)</li>
          <li>✓ Create escalation workflow for critical anomalies requiring management review</li>
          <li>✓ Establish baseline specifications for each industry to improve anomaly detection</li>
          <li>✓ Schedule weekly anomaly review meetings with technical and sales teams</li>
          <li>✓ Maintain historical anomaly database for pattern recognition and ML model improvement</li>
        </ul>
      </div>
    </div>
  )
}

export default AnomalyDetection
