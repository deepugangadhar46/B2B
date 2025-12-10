import React from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ArrowRight,
  FileText,
  Package,
  DollarSign,
  Bot
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const { workflowState } = useWorkflow()
  const navigate = useNavigate()
  
  // Sample data for charts
  const rfpTrendData = [
    { month: 'Jan', rfps: 12, won: 8 },
    { month: 'Feb', rfps: 15, won: 11 },
    { month: 'Mar', rfps: 18, won: 14 },
    { month: 'Apr', rfps: 22, won: 17 },
    { month: 'May', rfps: 25, won: 20 },
    { month: 'Jun', rfps: 28, won: 23 },
  ]

  const responseTimeData = [
    { week: 'W1', manual: 72, automated: 12 },
    { week: 'W2', manual: 68, automated: 10 },
    { week: 'W3', manual: 70, automated: 11 },
    { week: 'W4', manual: 71, automated: 9 },
  ]

  const winRateData = [
    { name: 'Won', value: 65, color: '#10b981' },
    { name: 'Lost', value: 25, color: '#ef4444' },
    { name: 'Pending', value: 10, color: '#f59e0b' },
  ]

  const stats = [
    { 
      title: 'Active RFPs', 
      value: '24', 
      change: '+12%', 
      icon: FileText, 
      color: 'bg-blue-500' 
    },
    { 
      title: 'Win Rate', 
      value: '65%', 
      change: '+5%', 
      icon: TrendingUp, 
      color: 'bg-green-500' 
    },
    { 
      title: 'Avg Response Time', 
      value: '12h', 
      change: '-60%', 
      icon: Clock, 
      color: 'bg-purple-500' 
    },
    { 
      title: 'Revenue Pipeline', 
      value: '₹45.2M', 
      change: '+18%', 
      icon: DollarSign, 
      color: 'bg-orange-500' 
    },
  ]

  const recentRFPs = [
    { 
      id: 'RFP-2024-001', 
      client: 'Maharashtra State Electricity Board', 
      value: '₹12.5M',
      deadline: '2024-02-15', 
      status: 'in-progress',
      matchScore: 92
    },
    { 
      id: 'RFP-2024-002', 
      client: 'Delhi Metro Rail Corporation', 
      value: '₹8.3M',
      deadline: '2024-02-20', 
      status: 'pending',
      matchScore: 87
    },
    { 
      id: 'RFP-2024-003', 
      client: 'Gujarat Industrial Development', 
      value: '₹15.7M',
      deadline: '2024-02-25', 
      status: 'completed',
      matchScore: 95
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">System Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 card-shadow hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${stat.color} rounded-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <span className={`text-sm font-medium ${
                stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-gray-500 text-sm mt-1">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RFP Trend Chart */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-4">RFP Submissions Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={rfpTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rfps" fill="#3b82f6" name="Total RFPs" />
              <Bar dataKey="won" fill="#10b981" name="Won" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Response Time Comparison */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-4">Response Time: Manual vs AI</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="manual" stroke="#ef4444" name="Manual (hours)" strokeWidth={2} />
              <Line type="monotone" dataKey="automated" stroke="#10b981" name="AI Automated (hours)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent RFPs and Win Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent RFPs Table */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Recent RFPs</h3>
            <Link to="/sales" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RFP ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Client</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Value</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Match</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRFPs.map((rfp) => (
                  <tr key={rfp.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link to={`/rfp/${rfp.id}`} className="text-primary-600 hover:text-primary-700 font-medium">
                        {rfp.id}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{rfp.client}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{rfp.value}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${rfp.matchScore}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{rfp.matchScore}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        rfp.status === 'completed' ? 'bg-green-100 text-green-700' :
                        rfp.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {rfp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Win Rate Pie Chart */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-4">Win Rate Analysis</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={winRateData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {winRateData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {winRateData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2`} style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow Diagram */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-xl font-semibold mb-6">AI Agent Workflow Process</h3>
        <div className="relative">
          {/* Sales Agent */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-48 p-4 rounded-lg border-2 ${
              workflowState.workflowStatus.sales === 'completed' ? 'border-green-500 bg-green-50' : 
              workflowState.workflowStatus.sales === 'processing' ? 'border-blue-500 bg-blue-50' : 
              'border-gray-300 bg-gray-50'
            }`}>
              <h4 className="font-semibold text-center mb-2">Sales Agent</h4>
              <ul className="text-xs space-y-1">
                <li>• Scans RFP websites</li>
                <li>• Finds RFPs due soon</li>
                <li>• Summarizes RFP details</li>
              </ul>
            </div>
            <div className="w-0.5 h-8 bg-gray-300"></div>
            <div className="text-gray-400">▼</div>
          </div>

          {/* Main Agent */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-48 p-4 rounded-lg border-2 ${
              workflowState.workflowStatus.main === 'completed' ? 'border-green-500 bg-green-50' : 
              workflowState.workflowStatus.main === 'processing' ? 'border-blue-500 bg-blue-50' : 
              'border-gray-300 bg-gray-50'
            }`}>
              <h4 className="font-semibold text-center mb-2">Main Agent (AI)</h4>
              <ul className="text-xs space-y-1">
                <li>• Receives RFP summary</li>
                <li>• Sends to Technical & Pricing</li>
                <li>• Combines all responses</li>
              </ul>
            </div>
            <div className="flex justify-center space-x-32 mt-4">
              <div className="text-gray-400">▼</div>
              <div className="text-gray-400">▼</div>
            </div>
          </div>

          {/* Technical and Pricing Agents */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className={`w-48 p-4 rounded-lg border-2 ${
              workflowState.workflowStatus.technical === 'completed' ? 'border-green-500 bg-green-50' : 
              workflowState.workflowStatus.technical === 'processing' ? 'border-blue-500 bg-blue-50' : 
              'border-gray-300 bg-gray-50'
            }`}>
              <h4 className="font-semibold text-center mb-2">Technical Agent</h4>
              <ul className="text-xs space-y-1">
                <li>• Reads RFP specs</li>
                <li>• Matches company SKUs</li>
                <li>• Gives Spec Match %</li>
                <li>• Recommends best SKUs</li>
              </ul>
            </div>
            <div className={`w-48 p-4 rounded-lg border-2 ${
              workflowState.workflowStatus.pricing === 'completed' ? 'border-green-500 bg-green-50' : 
              workflowState.workflowStatus.pricing === 'processing' ? 'border-blue-500 bg-blue-50' : 
              'border-gray-300 bg-gray-50'
            }`}>
              <h4 className="font-semibold text-center mb-2">Pricing Agent</h4>
              <ul className="text-xs space-y-1">
                <li>• Reads testing details</li>
                <li>• Takes product info</li>
                <li>• Adds price from table</li>
                <li>• Calculates total cost</li>
              </ul>
            </div>
          </div>

          {/* Convergence arrows */}
          <div className="flex justify-center space-x-32 mb-4">
            <div className="text-gray-400">▼</div>
            <div className="text-gray-400">▼</div>
          </div>
          <div className="flex justify-center mb-8">
            <div className="text-gray-400">▼</div>
          </div>

          {/* Main Agent Final */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-48 p-4 rounded-lg border-2 ${
              workflowState.workflowStatus.final === 'completed' ? 'border-green-500 bg-green-50' : 
              workflowState.workflowStatus.final === 'processing' ? 'border-blue-500 bg-blue-50' : 
              'border-gray-300 bg-gray-50'
            }`}>
              <h4 className="font-semibold text-center mb-2">Main Agent (Final)</h4>
              <ul className="text-xs space-y-1">
                <li>• Collects all outputs</li>
                <li>• Prepares final RFP</li>
                <li>• Response (SKUs + Price)</li>
              </ul>
            </div>
            <div className="w-0.5 h-8 bg-gray-300 mt-4"></div>
            <div className="text-gray-400">▼</div>
          </div>

          {/* Final Report */}
          <div className="flex flex-col items-center">
            <div className="w-56 p-4 rounded-lg border-2 border-primary-500 bg-primary-50">
              <h4 className="font-semibold text-center text-primary-900 mb-2">Final RFP Response Report</h4>
              <p className="text-xs text-center text-primary-700">(Products + Specs + Pricing)</p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => navigate('/sales')}
            className="px-6 py-3 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
          >
            <Bot size={20} />
            <span>Start New Workflow</span>
          </button>
        </div>
      </div>

      {/* AI Agents Performance */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
        <h3 className="text-xl font-semibold mb-4">AI Agents Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Sales Agent</span>
              <CheckCircle size={20} />
            </div>
            <p className="text-sm opacity-90">24 RFPs identified today</p>
            <p className="text-xs opacity-75 mt-1">98% accuracy rate</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Technical Agent</span>
              <Package size={20} />
            </div>
            <p className="text-sm opacity-90">156 SKUs matched</p>
            <p className="text-xs opacity-75 mt-1">Avg match: 92%</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Pricing Agent</span>
              <DollarSign size={20} />
            </div>
            <p className="text-sm opacity-90">₹45.2M quoted</p>
            <p className="text-xs opacity-75 mt-1">3% margin improvement</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
