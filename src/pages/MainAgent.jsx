import React, { useState, useEffect } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  Bot, 
  ArrowRight,
  Package,
  DollarSign,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Send,
  RefreshCw,
  Zap
} from 'lucide-react'

const MainAgent = () => {
  const { workflowState, mainAgentProcess } = useWorkflow()
  const navigate = useNavigate()
  const [processing, setProcessing] = useState(false)
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    if (workflowState.salesAgentData && !summary) {
      generateSummary()
    }
  }, [workflowState.salesAgentData])

  const generateSummary = () => {
    setProcessing(true)
    setTimeout(() => {
      const rfpSummary = {
        rfpId: workflowState.selectedRFP?.id,
        rfpTitle: workflowState.selectedRFP?.title,
        client: workflowState.selectedRFP?.source,
        value: workflowState.selectedRFP?.value,
        deadline: workflowState.selectedRFP?.deadline,
        
        // For Technical Agent
        productRequirements: workflowState.salesAgentData?.products?.map((product, idx) => ({
          id: idx + 1,
          name: product,
          specifications: {
            'Voltage Rating': idx === 0 ? '11kV' : '1.1kV',
            'Conductor Material': 'Aluminum',
            'Insulation': idx === 0 ? 'XLPE' : 'PVC',
            'Cross Section': idx === 0 ? '3x185 sq.mm' : '2.5 sq.mm'
          },
          quantity: idx === 0 ? '5000 meters' : '3000 meters'
        })),
        
        // For Pricing Agent
        testingRequirements: workflowState.salesAgentData?.testRequirements?.map(test => ({
          name: test,
          description: `${test} as per IS standards`,
          estimatedCost: null // To be filled by pricing agent
        })),
        
        processedAt: new Date().toISOString()
      }
      
      setSummary(rfpSummary)
      setProcessing(false)
    }, 2000)
  }

  const sendToAgents = () => {
    if (summary) {
      mainAgentProcess(summary)
      setTimeout(() => {
        navigate('/technical')
      }, 1000)
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle className="text-green-500" size={20} />
      case 'processing': return <RefreshCw className="text-blue-500 animate-spin" size={20} />
      case 'waiting': return <Clock className="text-gray-400" size={20} />
      default: return <AlertCircle className="text-gray-400" size={20} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Main Agent Orchestrator</h2>
          <p className="text-gray-500 mt-1">Coordinating RFP response workflow between all agents</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
          <Bot size={20} />
          <span className="font-medium">AI Orchestrator Active</span>
        </div>
      </div>

      {/* Workflow Status */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Workflow Status</h3>
        <div className="flex items-center justify-between">
          {Object.entries(workflowState.workflowStatus).map(([agent, status], idx) => (
            <div key={agent} className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                status === 'completed' ? 'bg-green-100' : 
                status === 'processing' ? 'bg-blue-100' : 
                'bg-gray-100'
              }`}>
                {getStatusIcon(status)}
              </div>
              <span className="text-xs font-medium mt-2 capitalize">{agent}</span>
              {idx < Object.keys(workflowState.workflowStatus).length - 1 && (
                <ArrowRight className="text-gray-300 mt-2" size={16} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RFP Information */}
      {workflowState.selectedRFP && (
        <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-primary-900 mb-4">Received RFP from Sales Agent</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-primary-600">RFP ID</p>
              <p className="font-semibold text-primary-900">{workflowState.selectedRFP.id}</p>
            </div>
            <div>
              <p className="text-sm text-primary-600">Client</p>
              <p className="font-semibold text-primary-900">{workflowState.selectedRFP.source}</p>
            </div>
            <div>
              <p className="text-sm text-primary-600">Value</p>
              <p className="font-semibold text-primary-900">{workflowState.selectedRFP.value}</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-primary-600 mb-2">Title</p>
            <p className="font-medium text-primary-900">{workflowState.selectedRFP.title}</p>
          </div>
        </div>
      )}

      {/* Processing Summary */}
      {processing && (
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center space-x-3">
            <RefreshCw className="text-blue-500 animate-spin" size={24} />
            <div>
              <h3 className="text-lg font-semibold">Processing RFP Data</h3>
              <p className="text-sm text-gray-500">Generating contextual summaries for Technical and Pricing agents...</p>
            </div>
          </div>
        </div>
      )}

      {/* Generated Summary */}
      {summary && !processing && (
        <div className="space-y-6">
          {/* Technical Agent Summary */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Package className="mr-2" size={20} />
                Summary for Technical Agent
              </h3>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Ready
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-2">Product Requirements to Match:</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  {summary.productRequirements?.map((product, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">Quantity: {product.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">
                          {Object.entries(product.specifications).slice(0, 2).map(([key, value]) => (
                            <span key={key} className="mr-2">{value}</span>
                          ))}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Agent Summary */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center">
                <DollarSign className="mr-2" size={20} />
                Summary for Pricing Agent
              </h3>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Ready
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-2">Testing & Acceptance Requirements:</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  {summary.testingRequirements?.map((test, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                      <div>
                        <p className="font-medium">{test.name}</p>
                        <p className="text-sm text-gray-500">{test.description}</p>
                      </div>
                      <span className="text-sm text-gray-400">Cost TBD</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-900">Ready to Send to Agents</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Summaries have been prepared for Technical and Pricing agents
                </p>
              </div>
              <button 
                onClick={sendToAgents}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
              >
                <Send size={20} />
                <span>Send to Technical & Pricing Agents</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Waiting State */}
      {!workflowState.selectedRFP && (
        <div className="bg-white rounded-xl p-12 card-shadow text-center">
          <Bot size={48} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Waiting for RFP from Sales Agent</h3>
          <p className="text-gray-500 mb-6">The Main Agent will process RFP data once received from the Sales Agent</p>
          <button 
            onClick={() => navigate('/sales')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Go to Sales Agent
          </button>
        </div>
      )}

      {/* Workflow Diagram */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Workflow Process</h3>
        <div className="flex items-center justify-center space-x-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
              <FileText className="text-blue-600" size={32} />
            </div>
            <p className="text-xs font-medium">Receive RFP</p>
          </div>
          <ArrowRight className="text-gray-400" />
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
              <Zap className="text-purple-600" size={32} />
            </div>
            <p className="text-xs font-medium">Process Data</p>
          </div>
          <ArrowRight className="text-gray-400" />
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center mb-2">
              <Send className="text-green-600" size={32} />
            </div>
            <p className="text-xs font-medium">Send to Agents</p>
          </div>
          <ArrowRight className="text-gray-400" />
          <div className="text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-lg flex items-center justify-center mb-2">
              <FileText className="text-orange-600" size={32} />
            </div>
            <p className="text-xs font-medium">Collect Results</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainAgent
