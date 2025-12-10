import React, { useState } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  Search, 
  Globe, 
  Calendar,
  Filter,
  Download,
  Eye,
  Bot,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  ExternalLink,
  RefreshCw,
  Send
} from 'lucide-react'

const SalesAgent = () => {
  const { sendToMainAgent, workflowState } = useWorkflow()
  const navigate = useNavigate()
  const [scanning, setScanning] = useState(false)
  const [selectedRFP, setSelectedRFP] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  // Sample RFP data
  const rfpSources = [
    { id: 1, name: 'GeM Portal', url: 'gem.gov.in', status: 'active', lastScanned: '2 hours ago' },
    { id: 2, name: 'CPPP', url: 'eprocure.gov.in', status: 'active', lastScanned: '1 hour ago' },
    { id: 3, name: 'Maharashtra Tenders', url: 'mahatenders.gov.in', status: 'active', lastScanned: '3 hours ago' },
    { id: 4, name: 'Railway Tenders', url: 'ireps.gov.in', status: 'scanning', lastScanned: 'Scanning now...' },
  ]

  const identifiedRFPs = [
    {
      id: 'RFP-2024-001',
      title: 'Supply of HT Cables for Mumbai Metro Line 3',
      source: 'Maharashtra Tenders',
      value: '₹12.5M',
      deadline: '2024-02-15',
      daysLeft: 15,
      status: 'new',
      matchScore: 92,
      products: ['HT Cables', 'Control Cables', 'Instrumentation Cables'],
      testRequirements: ['Type Test', 'Routine Test', 'Acceptance Test'],
      description: 'Supply and installation of various types of cables for Mumbai Metro Line 3 project including testing and commissioning.'
    },
    {
      id: 'RFP-2024-002',
      title: 'Electrical Wiring for Delhi Airport Terminal 4',
      source: 'CPPP',
      value: '₹8.3M',
      deadline: '2024-02-20',
      daysLeft: 20,
      status: 'qualified',
      matchScore: 87,
      products: ['LT Cables', 'Fire Resistant Cables', 'Armoured Cables'],
      testRequirements: ['Fire Test', 'Mechanical Test', 'Electrical Test'],
      description: 'Complete electrical wiring solution for the new Terminal 4 at Delhi International Airport.'
    },
    {
      id: 'RFP-2024-003',
      title: 'Power Cables for Gujarat Solar Park',
      source: 'GeM Portal',
      value: '₹15.7M',
      deadline: '2024-02-25',
      daysLeft: 25,
      status: 'in-progress',
      matchScore: 95,
      products: ['Solar DC Cables', 'AC Power Cables', 'Earthing Cables'],
      testRequirements: ['UV Test', 'Temperature Test', 'Insulation Test'],
      description: 'Supply of specialized cables for 500MW solar park in Gujarat including DC and AC power transmission cables.'
    },
    {
      id: 'RFP-2024-004',
      title: 'Railway Signaling Cables - Western Railway',
      source: 'Railway Tenders',
      value: '₹6.2M',
      deadline: '2024-03-01',
      daysLeft: 30,
      status: 'new',
      matchScore: 78,
      products: ['Signaling Cables', 'Telecom Cables', 'Quad Cables'],
      testRequirements: ['Signal Integrity Test', 'Crosstalk Test', 'Impedance Test'],
      description: 'Specialized signaling and telecommunication cables for Western Railway modernization project.'
    }
  ]

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
    }, 3000)
  }

  const handleSelectRFP = (rfp) => {
    setSelectedRFP(rfp)
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-700'
      case 'qualified': return 'bg-green-100 text-green-700'
      case 'in-progress': return 'bg-yellow-100 text-yellow-700'
      case 'submitted': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const filteredRFPs = filterStatus === 'all' 
    ? identifiedRFPs 
    : identifiedRFPs.filter(rfp => rfp.status === filterStatus)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Sales Agent</h2>
          <p className="text-gray-500 mt-1">AI-powered RFP identification and qualification</p>
        </div>
        <button 
          onClick={handleScan}
          disabled={scanning}
          className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
        >
          {scanning ? (
            <>
              <RefreshCw className="animate-spin" size={20} />
              <span>Scanning...</span>
            </>
          ) : (
            <>
              <Search size={20} />
              <span>Scan for New RFPs</span>
            </>
          )}
        </button>
      </div>

      {/* RFP Sources */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Globe className="mr-2" size={20} />
          RFP Sources Monitor
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {rfpSources.map((source) => (
            <div key={source.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{source.name}</h4>
                {source.status === 'scanning' ? (
                  <RefreshCw className="text-primary-600 animate-spin" size={16} />
                ) : (
                  <CheckCircle className="text-green-500" size={16} />
                )}
              </div>
              <p className="text-xs text-gray-500 mb-2">{source.url}</p>
              <p className="text-xs text-gray-400">{source.lastScanned}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Stats */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Identified RFPs</h3>
              <p className="text-sm text-gray-500 mt-1">Due within next 3 months</p>
            </div>
            <div className="flex space-x-2">
              {['all', 'new', 'qualified', 'in-progress'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status 
                      ? 'bg-primary-100 text-primary-700' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RFP List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Available RFPs</h3>
          {filteredRFPs.map((rfp) => (
            <div 
              key={rfp.id}
              onClick={() => handleSelectRFP(rfp)}
              className={`bg-white rounded-lg p-5 border-2 cursor-pointer transition-all ${
                selectedRFP?.id === rfp.id 
                  ? 'border-primary-500 shadow-lg' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{rfp.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{rfp.id} • {rfp.source}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(rfp.status)}`}>
                  {rfp.status}
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500">Value</p>
                  <p className="font-medium">{rfp.value}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Deadline</p>
                  <p className="font-medium text-orange-600">{rfp.daysLeft} days</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Match Score</p>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${rfp.matchScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{rfp.matchScore}%</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {rfp.products.slice(0, 2).map((product, idx) => (
                  <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {product}
                  </span>
                ))}
                {rfp.products.length > 2 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    +{rfp.products.length - 2} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* RFP Details */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="font-semibold text-gray-900 mb-4">RFP Details</h3>
          {selectedRFP ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">{selectedRFP.title}</h4>
                <p className="text-sm text-gray-600">{selectedRFP.description}</p>
              </div>

              <div className="border-t pt-4">
                <h5 className="font-medium text-gray-900 mb-2">Products Required</h5>
                <div className="space-y-1">
                  {selectedRFP.products.map((product, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <Package className="mr-2 text-gray-400" size={16} />
                      {product}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <h5 className="font-medium text-gray-900 mb-2">Testing Requirements</h5>
                <div className="space-y-1">
                  {selectedRFP.testRequirements.map((test, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <CheckCircle className="mr-2 text-gray-400" size={16} />
                      {test}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4 flex space-x-3">
                <button 
                  onClick={() => {
                    sendToMainAgent(selectedRFP)
                    setTimeout(() => navigate('/main'), 500)
                  }}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Send to Main Agent</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Bot size={48} className="mx-auto mb-3 opacity-50" />
              <p>Select an RFP to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SalesAgent
