import React, { useState } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import {
  Send,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Filter,
  Download,
  MessageSquare,
  Calendar,
  DollarSign,
  BarChart3
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Submissions = () => {
  const { submissions, recordOutcome } = useWorkflow()
  const navigate = useNavigate()
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [showOutcomeModal, setShowOutcomeModal] = useState(false)
  const [outcomeNotes, setOutcomeNotes] = useState('')
  const [selectedOutcome, setSelectedOutcome] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  const handleRecordOutcome = (rfpId) => {
    if (selectedOutcome) {
      recordOutcome(rfpId, selectedOutcome, outcomeNotes)
      setShowOutcomeModal(false)
      setOutcomeNotes('')
      setSelectedOutcome(null)
    }
  }

  const filteredSubmissions = filterStatus === 'all'
    ? submissions
    : submissions.filter(sub => sub.status === filterStatus)

  const stats = {
    total: submissions.length,
    submitted: submissions.filter(s => s.status === 'submitted').length,
    won: submissions.filter(s => s.status === 'won').length,
    lost: submissions.filter(s => s.status === 'lost').length,
    winRate: submissions.length > 0
      ? Math.round((submissions.filter(s => s.status === 'won').length / submissions.length) * 100)
      : 0
  }

  const statusDistribution = [
    { name: 'Submitted', value: stats.submitted, color: '#3b82f6' },
    { name: 'Won', value: stats.won, color: '#10b981' },
    { name: 'Lost', value: stats.lost, color: '#ef4444' }
  ]

  const monthlyData = [
    { month: 'Jan', submitted: 3, won: 2, lost: 1 },
    { month: 'Feb', submitted: 5, won: 3, lost: 2 },
    { month: 'Mar', submitted: 4, won: 3, lost: 1 },
    { month: 'Apr', submitted: 6, won: 4, lost: 2 },
    { month: 'May', submitted: 7, won: 5, lost: 2 },
    { month: 'Jun', submitted: 8, won: 6, lost: 2 }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'submitted':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium flex items-center space-x-1"><Clock size={12} /> <span>Submitted</span></span>
      case 'won':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center space-x-1"><CheckCircle size={12} /> <span>Won</span></span>
      case 'lost':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium flex items-center space-x-1"><XCircle size={12} /> <span>Lost</span></span>
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Unknown</span>
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount) => {
    if (!amount) return '₹0'
    return `₹${(amount / 100000).toFixed(2)}L`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Submissions & Outcomes</h2>
          <p className="text-gray-500 mt-1">Track submitted RFPs and record outcomes</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Report</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Submissions</p>
            <Send className="text-blue-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-xs text-gray-500 mt-1">All time</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Pending</p>
            <Clock className="text-yellow-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.submitted}</p>
          <p className="text-xs text-yellow-600 mt-1">Awaiting outcome</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Won</p>
            <CheckCircle className="text-green-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.won}</p>
          <p className="text-xs text-green-600 mt-1">Successful bids</p>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Lost</p>
            <XCircle className="text-red-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.lost}</p>
          <p className="text-xs text-red-600 mt-1">Unsuccessful bids</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 card-shadow border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-purple-700 font-medium">Win Rate</p>
            <TrendingUp className="text-purple-600" size={20} />
          </div>
          <p className="text-3xl font-bold text-purple-900">{stats.winRate}%</p>
          <p className="text-xs text-purple-600 mt-1">Success ratio</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Submission Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Monthly Submissions Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="submitted" fill="#3b82f6" name="Submitted" />
              <Bar dataKey="won" fill="#10b981" name="Won" />
              <Bar dataKey="lost" fill="#ef4444" name="Lost" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Submissions List */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Submission History</h3>
          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-gray-600" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Statuses</option>
              <option value="submitted">Submitted</option>
              <option value="won">Won</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        </div>

        {filteredSubmissions.length === 0 ? (
          <div className="text-center py-12">
            <Send className="mx-auto mb-3 text-gray-400" size={40} />
            <p className="text-gray-500">No submissions found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RFP ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Title</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Client</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Quoted Value</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Submission Date</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((submission) => (
                  <tr key={submission.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <p className="font-medium text-primary-600">{submission.rfpId}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-gray-900 font-medium">{submission.rfpTitle}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-gray-600">{submission.client}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-medium text-gray-900">{formatCurrency(submission.quotedValue)}</p>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <p className="text-sm text-gray-600">{formatDate(submission.submissionDate)}</p>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {getStatusBadge(submission.status)}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {submission.status === 'submitted' ? (
                        <button
                          onClick={() => {
                            setSelectedSubmission(submission)
                            setShowOutcomeModal(true)
                          }}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200 transition-colors"
                        >
                          Record Outcome
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium hover:bg-gray-200 transition-colors"
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Outcome Modal */}
      {showOutcomeModal && selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 card-shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Record RFP Outcome</h3>
            <p className="text-sm text-gray-600 mb-4">
              RFP: <span className="font-medium">{selectedSubmission.rfpId}</span>
            </p>

            <div className="space-y-4 mb-6">
              <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedOutcome('won')}>
                <input
                  type="radio"
                  name="outcome"
                  value="won"
                  checked={selectedOutcome === 'won'}
                  onChange={() => setSelectedOutcome('won')}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-medium text-gray-900">Won</p>
                  <p className="text-xs text-gray-500">RFP was successfully awarded</p>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedOutcome('lost')}>
                <input
                  type="radio"
                  name="outcome"
                  value="lost"
                  checked={selectedOutcome === 'lost'}
                  onChange={() => setSelectedOutcome('lost')}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-medium text-gray-900">Lost</p>
                  <p className="text-xs text-gray-500">RFP was not awarded</p>
                </div>
              </label>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
              <textarea
                value={outcomeNotes}
                onChange={(e) => setOutcomeNotes(e.target.value)}
                placeholder="Add any notes about the outcome..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="3"
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowOutcomeModal(false)
                  setOutcomeNotes('')
                  setSelectedOutcome(null)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRecordOutcome(selectedSubmission.rfpId)}
                disabled={!selectedOutcome}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Record Outcome
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Submissions
