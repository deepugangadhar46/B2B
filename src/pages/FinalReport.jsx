import React, { useEffect, useState } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  FileText,
  Download,
  Send,
  CheckCircle,
  Package,
  DollarSign,
  Bot,
  Calendar,
  Building,
  TrendingUp,
  Printer,
  Mail,
  RefreshCw
} from 'lucide-react'

const FinalReport = () => {
  const { workflowState, generateFinalReport, resetWorkflow, submitRFP } = useWorkflow()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (workflowState.workflowStatus.final === 'processing' && !report) {
      handleGenerateReport()
    }
  }, [workflowState.workflowStatus.final])

  const handleGenerateReport = () => {
    setGenerating(true)
    setTimeout(() => {
      const finalReport = generateFinalReport()
      setReport(finalReport)
      setGenerating(false)
    }, 2000)
  }

  const handleSubmit = () => {
    const submission = submitRFP()
    setSubmitted(true)
    setTimeout(() => {
      navigate('/submissions')
    }, 1500)
  }

  const handleStartNew = () => {
    resetWorkflow()
    navigate('/sales')
  }

  // Sample final data (combining all agent outputs)
  const finalData = report || {
    rfpId: workflowState.selectedRFP?.id || 'RFP-2024-001',
    rfpTitle: workflowState.selectedRFP?.title || 'Supply of HT Cables for Mumbai Metro Line 3',
    client: workflowState.selectedRFP?.source || 'Maharashtra State Electricity Board',
    submissionDeadline: '2024-02-15',
    
    products: [
      {
        rfpProduct: 'HT Cable 11kV XLPE',
        matchedSKU: 'HTC-11KV-AL-185',
        productName: 'PowerMax HT Cable 11kV',
        matchScore: 95,
        quantity: '5000 meters',
        unitPrice: 2850,
        totalPrice: 14250000
      },
      {
        rfpProduct: 'Control Cable 1.1kV',
        matchedSKU: 'CC-1KV-12C-2.5',
        productName: 'ControlPro Cable 12C',
        matchScore: 92,
        quantity: '3000 meters',
        unitPrice: 450,
        totalPrice: 1350000
      }
    ],
    
    testing: [
      { name: 'Type Test', cost: 150000 },
      { name: 'Routine Test', cost: 75000 },
      { name: 'Acceptance Test', cost: 200000 },
      { name: 'Third Party Inspection', cost: 100000 }
    ],
    
    additionalCosts: [
      { name: 'Transportation', cost: 450000 },
      { name: 'Installation Support', cost: 250000 },
      { name: 'Documentation', cost: 50000 },
      { name: 'Insurance', cost: 180000 }
    ],
    
    summary: {
      materialCost: 15600000,
      testingCost: 525000,
      additionalCost: 930000,
      subtotal: 17055000,
      margin: 2046600,
      finalPrice: 19101600,
      marginPercentage: 12
    }
  }

  const formatCurrency = (amount) => {
    return `₹${(amount / 100000).toFixed(2)}L`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Final RFP Response Report</h2>
          <p className="text-gray-500 mt-1">Complete consolidated response ready for submission</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleStartNew}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <RefreshCw size={20} />
            <span>New RFP</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={20} />
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Printer size={20} />
          </button>
        </div>
      </div>

      {/* Workflow Complete Status */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900">Workflow Complete</h3>
              <p className="text-sm text-green-700">All agents have successfully processed the RFP</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-green-600">Total Processing Time</p>
            <p className="text-2xl font-bold text-green-900">12 minutes</p>
          </div>
        </div>
      </div>

      {submitted && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border border-green-300 text-center">
          <CheckCircle className="mx-auto mb-4 text-green-600 animate-bounce" size={48} />
          <h3 className="text-xl font-semibold text-green-900 mb-2">RFP Submitted Successfully!</h3>
          <p className="text-green-700">Your response has been recorded. Redirecting to submissions...</p>
        </div>
      )}

      {generating ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center">
          <RefreshCw className="mx-auto mb-4 text-blue-500 animate-spin" size={48} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Generating Final Report</h3>
          <p className="text-gray-500">Consolidating outputs from all agents...</p>
        </div>
      ) : !submitted && (
        <>
          {/* RFP Information */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <FileText className="mr-2" size={20} />
              RFP Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">RFP ID</p>
                <p className="font-semibold">{finalData.rfpId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Client</p>
                <p className="font-semibold">{finalData.client}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Submission Deadline</p>
                <p className="font-semibold text-orange-600">{finalData.submissionDeadline}</p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600">Project Title</p>
              <p className="font-semibold">{finalData.rfpTitle}</p>
            </div>
          </div>

          {/* Product Matching Results */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Package className="mr-2" size={20} />
              Product Selection & Pricing
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RFP Product</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Selected SKU</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Match %</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Quantity</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Unit Price</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {finalData.products.map((product, idx) => (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        <p className="font-medium">{product.rfpProduct}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium">{product.matchedSKU}</p>
                        <p className="text-xs text-gray-500">{product.productName}</p>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          product.matchScore >= 90 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {product.matchScore}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-sm">{product.quantity}</td>
                      <td className="py-3 px-4 text-right text-sm">₹{product.unitPrice}</td>
                      <td className="py-3 px-4 text-right font-medium">{formatCurrency(product.totalPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Testing & Additional Costs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 card-shadow">
              <h3 className="text-lg font-semibold mb-4">Testing & Acceptance Costs</h3>
              <div className="space-y-2">
                {finalData.testing.map((test, idx) => (
                  <div key={idx} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-700">{test.name}</span>
                    <span className="font-medium">{formatCurrency(test.cost)}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2">
                  <span className="font-medium">Total Testing</span>
                  <span className="font-bold text-green-600">{formatCurrency(finalData.summary.testingCost)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 card-shadow">
              <h3 className="text-lg font-semibold mb-4">Additional Costs</h3>
              <div className="space-y-2">
                {finalData.additionalCosts.map((cost, idx) => (
                  <div key={idx} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-700">{cost.name}</span>
                    <span className="font-medium">{formatCurrency(cost.cost)}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2">
                  <span className="font-medium">Total Additional</span>
                  <span className="font-bold text-orange-600">{formatCurrency(finalData.summary.additionalCost)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Final Pricing Summary */}
          <div className="bg-gradient-to-r from-primary-50 to-indigo-50 rounded-xl p-6 border border-primary-200">
            <h3 className="text-xl font-semibold text-primary-900 mb-6">Final Quotation Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Material Cost</span>
                <span className="font-medium text-lg">{formatCurrency(finalData.summary.materialCost)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Testing & Acceptance</span>
                <span className="font-medium text-lg">{formatCurrency(finalData.summary.testingCost)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Additional Costs</span>
                <span className="font-medium text-lg">{formatCurrency(finalData.summary.additionalCost)}</span>
              </div>
              <div className="border-t-2 border-primary-200 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-medium text-lg">{formatCurrency(finalData.summary.subtotal)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Margin ({finalData.summary.marginPercentage}%)</span>
                <span className="font-medium text-lg text-green-600">+{formatCurrency(finalData.summary.margin)}</span>
              </div>
              <div className="border-t-2 border-primary-300 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary-900">Final Quote</span>
                  <span className="text-3xl font-bold text-primary-900">₹{(finalData.summary.finalPrice / 10000000).toFixed(2)}Cr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Agent Performance Summary */}
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Bot className="mr-2" size={20} />
              Agent Performance Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-900">Sales Agent</span>
                  <CheckCircle className="text-blue-600" size={16} />
                </div>
                <p className="text-xs text-blue-700">RFP identified & qualified</p>
                <p className="text-xs text-blue-600 mt-1">Time: 2 min</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-900">Main Agent</span>
                  <CheckCircle className="text-purple-600" size={16} />
                </div>
                <p className="text-xs text-purple-700">Orchestrated workflow</p>
                <p className="text-xs text-purple-600 mt-1">Time: 1 min</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-900">Technical Agent</span>
                  <CheckCircle className="text-green-600" size={16} />
                </div>
                <p className="text-xs text-green-700">SKUs matched: 95% avg</p>
                <p className="text-xs text-green-600 mt-1">Time: 5 min</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-900">Pricing Agent</span>
                  <CheckCircle className="text-orange-600" size={16} />
                </div>
                <p className="text-xs text-orange-700">Pricing optimized</p>
                <p className="text-xs text-orange-600 mt-1">Time: 4 min</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-green-900">Ready for Submission</h3>
                <p className="text-sm text-green-700 mt-1">
                  The RFP response has been prepared and is ready to be submitted to {finalData.client}
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 border border-green-300 text-green-700 rounded-lg hover:bg-green-50 transition-colors flex items-center space-x-2">
                  <Mail size={20} />
                  <span>Email Draft</span>
                </button>
                <button 
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <Send size={20} />
                  <span>Submit RFP Response</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default FinalReport
