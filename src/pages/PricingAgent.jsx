import React, { useState, useEffect } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  DollarSign, 
  Calculator,
  FileText,
  TrendingUp,
  Package,
  Shield,
  CheckCircle,
  AlertCircle,
  Bot,
  Download,
  Send,
  IndianRupee
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const PricingAgent = () => {
  const { workflowState, pricingAgentComplete } = useWorkflow()
  const navigate = useNavigate()
  const [calculating, setCalculating] = useState(false)
  const [showBreakdown, setShowBreakdown] = useState(true)

  // Product pricing data from Technical Agent
  const productPricing = [
    {
      id: 1,
      sku: 'HTC-11KV-AL-185',
      name: 'PowerMax HT Cable 11kV',
      quantity: 5000,
      unit: 'meters',
      unitPrice: 2850,
      totalPrice: 14250000,
      margin: 12
    },
    {
      id: 2,
      sku: 'CC-1KV-12C-2.5',
      name: 'ControlPro Cable 12C',
      quantity: 3000,
      unit: 'meters',
      unitPrice: 450,
      totalPrice: 1350000,
      margin: 15
    }
  ]

  // Testing and service costs
  const testingCosts = [
    { name: 'Type Test', cost: 150000, description: 'Factory type testing as per IS standards' },
    { name: 'Routine Test', cost: 75000, description: 'Routine testing for each batch' },
    { name: 'Acceptance Test', cost: 200000, description: 'On-site acceptance testing' },
    { name: 'Third Party Inspection', cost: 100000, description: 'Independent inspection charges' }
  ]

  // Additional costs
  const additionalCosts = [
    { name: 'Transportation', cost: 450000, percentage: 2.8 },
    { name: 'Installation Support', cost: 250000, percentage: 1.5 },
    { name: 'Documentation', cost: 50000, percentage: 0.3 },
    { name: 'Insurance', cost: 180000, percentage: 1.1 }
  ]

  // Calculate totals
  const materialCost = productPricing.reduce((sum, item) => sum + item.totalPrice, 0)
  const testingCost = testingCosts.reduce((sum, item) => sum + item.cost, 0)
  const additionalCost = additionalCosts.reduce((sum, item) => sum + item.cost, 0)
  const totalCost = materialCost + testingCost + additionalCost
  const marginAmount = totalCost * 0.12 // 12% margin
  const finalPrice = totalCost + marginAmount

  // Chart data
  const costBreakdownData = [
    { name: 'Materials', value: materialCost, color: '#3b82f6' },
    { name: 'Testing', value: testingCost, color: '#10b981' },
    { name: 'Additional', value: additionalCost, color: '#f59e0b' },
    { name: 'Margin', value: marginAmount, color: '#8b5cf6' }
  ]

  const marginAnalysis = [
    { product: 'HT Cable', current: 12, industry: 10, optimal: 14 },
    { product: 'Control Cable', current: 15, industry: 12, optimal: 16 }
  ]

  const handleCalculate = () => {
    setCalculating(true)
    setTimeout(() => {
      setCalculating(false)
    }, 2000)
  }

  const formatCurrency = (amount) => {
    return `₹${(amount / 100000).toFixed(2)}L`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Pricing Agent</h2>
          <p className="text-gray-500 mt-1">AI-powered cost estimation and pricing optimization</p>
        </div>
        <button 
          onClick={handleCalculate}
          disabled={calculating}
          className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
        >
          {calculating ? (
            <>
              <Calculator className="animate-pulse" size={20} />
              <span>Calculating...</span>
            </>
          ) : (
            <>
              <Calculator size={20} />
              <span>Recalculate Pricing</span>
            </>
          )}
        </button>
      </div>

      {/* RFP Info */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-primary-900">Active RFP: RFP-2024-001</h3>
            <p className="text-primary-700 mt-1">Mumbai Metro Line 3 - Cable Supply Project</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-primary-600">Estimated Value</p>
            <p className="text-2xl font-bold text-primary-900">₹{(finalPrice / 10000000).toFixed(2)}Cr</p>
          </div>
        </div>
      </div>

      {/* Pricing Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <Package className="text-blue-600" size={20} />
            <span className="text-xs text-gray-500">Materials</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(materialCost)}</p>
          <p className="text-xs text-gray-500 mt-1">{(materialCost / totalCost * 100).toFixed(1)}% of total</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <Shield className="text-green-600" size={20} />
            <span className="text-xs text-gray-500">Testing</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(testingCost)}</p>
          <p className="text-xs text-gray-500 mt-1">{(testingCost / totalCost * 100).toFixed(1)}% of total</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="text-orange-600" size={20} />
            <span className="text-xs text-gray-500">Additional</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(additionalCost)}</p>
          <p className="text-xs text-gray-500 mt-1">{(additionalCost / totalCost * 100).toFixed(1)}% of total</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="text-purple-600" size={20} />
            <span className="text-xs text-gray-500">Margin</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(marginAmount)}</p>
          <p className="text-xs text-green-600 mt-1">12% margin</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Pricing Table */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-4">Product Pricing Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-700">Product</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-gray-700">Qty</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-gray-700">Unit Price</th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-gray-700">Total</th>
                </tr>
              </thead>
              <tbody>
                {productPricing.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.sku}</p>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right text-sm">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="py-3 px-2 text-right text-sm">
                      ₹{item.unitPrice}
                    </td>
                    <td className="py-3 px-2 text-right text-sm font-medium">
                      {formatCurrency(item.totalPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cost Distribution Chart */}
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-semibold mb-4">Cost Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={costBreakdownData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {costBreakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {costBreakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2`} style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-medium">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testing & Services Costs */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Testing & Acceptance Costs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testingCosts.map((test) => (
            <div key={test.name} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
              <CheckCircle className="text-green-500 mt-1" size={20} />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">{test.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{test.description}</p>
                  </div>
                  <span className="font-medium text-gray-900">{formatCurrency(test.cost)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Margin Analysis */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Margin Analysis & Optimization</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={marginAnalysis}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="product" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="current" fill="#3b82f6" name="Current %" />
            <Bar dataKey="industry" fill="#10b981" name="Industry Avg %" />
            <Bar dataKey="optimal" fill="#f59e0b" name="Optimal %" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-start space-x-2">
            <Bot className="text-blue-600 mt-1" size={20} />
            <div>
              <p className="text-sm font-medium text-blue-900">AI Recommendation</p>
              <p className="text-xs text-blue-700 mt-1">
                Current margin of 12% is competitive. Consider increasing to 13.5% for optimal profitability while maintaining competitiveness.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Quotation */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-green-900 mb-4">Final Quotation Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-700">Material Cost</span>
            <span className="font-medium">{formatCurrency(materialCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-700">Testing & Acceptance</span>
            <span className="font-medium">{formatCurrency(testingCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-700">Additional Costs</span>
            <span className="font-medium">{formatCurrency(additionalCost)}</span>
          </div>
          <div className="border-t border-green-200 pt-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Subtotal</span>
              <span className="font-medium">{formatCurrency(totalCost)}</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Margin (12%)</span>
            <span className="font-medium text-green-600">+{formatCurrency(marginAmount)}</span>
          </div>
          <div className="border-t-2 border-green-300 pt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-green-900">Final Quote</span>
              <span className="text-2xl font-bold text-green-900">₹{(finalPrice / 10000000).toFixed(2)}Cr</span>
            </div>
          </div>
        </div>
        <div className="mt-6 flex space-x-3">
          <button 
            onClick={() => {
              const pricingData = {
                materialCost,
                testingCost,
                additionalCost,
                totalCost,
                marginAmount,
                finalPrice,
                products: productPricing,
                testing: testingCosts,
                additional: additionalCosts
              }
              pricingAgentComplete(pricingData)
              setTimeout(() => navigate('/final-report'), 500)
            }}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Send size={20} />
            <span>Generate Final Report</span>
          </button>
          <button className="px-4 py-2 border border-green-300 text-green-700 rounded-lg hover:bg-green-50 transition-colors">
            <Download size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default PricingAgent
