import React, { useState, useEffect } from 'react'
import { useWorkflow } from '../context/WorkflowContext'
import { useNavigate } from 'react-router-dom'
import { 
  Package, 
  Search, 
  CheckCircle,
  AlertCircle,
  FileText,
  Bot,
  TrendingUp,
  Filter,
  Database,
  Zap,
  Shield,
  Cpu
} from 'lucide-react'

const TechnicalAgent = () => {
  const { workflowState, technicalAgentComplete } = useWorkflow()
  const navigate = useNavigate()
  const [selectedRFP, setSelectedRFP] = useState(workflowState.selectedRFP?.id || 'RFP-2024-001')
  const [matching, setMatching] = useState(false)
  const [matchingComplete, setMatchingComplete] = useState(false)

  // Sample RFP products that need matching
  const rfpProducts = [
    {
      id: 1,
      rfpId: 'RFP-2024-001',
      productName: 'HT Cable 11kV XLPE',
      specifications: {
        'Voltage Rating': '11kV',
        'Conductor Material': 'Aluminum',
        'Insulation': 'XLPE',
        'Armor': 'Steel Wire',
        'Cross Section': '3x185 sq.mm'
      },
      quantity: '5000 meters',
      matchedProducts: [
        {
          sku: 'HTC-11KV-AL-185',
          name: 'PowerMax HT Cable 11kV',
          matchScore: 95,
          specs: {
            'Voltage Rating': '11kV',
            'Conductor Material': 'Aluminum',
            'Insulation': 'XLPE',
            'Armor': 'Steel Wire',
            'Cross Section': '3x185 sq.mm'
          }
        },
        {
          sku: 'HTC-11KV-AL-240',
          name: 'UltraFlex HT Cable 11kV',
          matchScore: 82,
          specs: {
            'Voltage Rating': '11kV',
            'Conductor Material': 'Aluminum',
            'Insulation': 'XLPE',
            'Armor': 'Steel Wire',
            'Cross Section': '3x240 sq.mm'
          }
        },
        {
          sku: 'HTC-11KV-CU-185',
          name: 'Premium HT Cable 11kV',
          matchScore: 78,
          specs: {
            'Voltage Rating': '11kV',
            'Conductor Material': 'Copper',
            'Insulation': 'XLPE',
            'Armor': 'Steel Wire',
            'Cross Section': '3x185 sq.mm'
          }
        }
      ]
    },
    {
      id: 2,
      rfpId: 'RFP-2024-001',
      productName: 'Control Cable 1.1kV',
      specifications: {
        'Voltage Rating': '1.1kV',
        'Cores': '12 Core',
        'Conductor Size': '2.5 sq.mm',
        'Insulation': 'PVC',
        'Shielding': 'Copper Tape'
      },
      quantity: '3000 meters',
      matchedProducts: [
        {
          sku: 'CC-1KV-12C-2.5',
          name: 'ControlPro Cable 12C',
          matchScore: 92,
          specs: {
            'Voltage Rating': '1.1kV',
            'Cores': '12 Core',
            'Conductor Size': '2.5 sq.mm',
            'Insulation': 'PVC',
            'Shielding': 'Copper Tape'
          }
        },
        {
          sku: 'CC-1KV-12C-4',
          name: 'FlexControl Cable',
          matchScore: 75,
          specs: {
            'Voltage Rating': '1.1kV',
            'Cores': '12 Core',
            'Conductor Size': '4 sq.mm',
            'Insulation': 'PVC',
            'Shielding': 'Copper Tape'
          }
        },
        {
          sku: 'CC-1KV-10C-2.5',
          name: 'Standard Control Cable',
          matchScore: 70,
          specs: {
            'Voltage Rating': '1.1kV',
            'Cores': '10 Core',
            'Conductor Size': '2.5 sq.mm',
            'Insulation': 'PVC',
            'Shielding': 'Aluminum'
          }
        }
      ]
    }
  ]

  // Product database stats
  const databaseStats = {
    totalSKUs: 1247,
    categories: 15,
    lastUpdated: '2 hours ago',
    matchingAlgorithm: 'AI-ML v2.3'
  }

  const handleMatch = () => {
    setMatching(true)
    setTimeout(() => {
      setMatching(false)
    }, 2000)
  }

  const getMatchColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-50'
    if (score >= 75) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getSpecMatch = (rfpSpec, productSpec) => {
    return rfpSpec === productSpec ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Technical Agent</h2>
          <p className="text-gray-500 mt-1">AI-powered product matching and SKU recommendation</p>
        </div>
        <button 
          onClick={handleMatch}
          disabled={matching}
          className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
        >
          {matching ? (
            <>
              <Cpu className="animate-pulse" size={20} />
              <span>Matching...</span>
            </>
          ) : (
            <>
              <Search size={20} />
              <span>Run SKU Matching</span>
            </>
          )}
        </button>
      </div>

      {/* Database Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <Database className="text-primary-600" size={20} />
            <span className="text-2xl font-bold">{databaseStats.totalSKUs}</span>
          </div>
          <p className="text-sm text-gray-600">Total SKUs</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <Package className="text-primary-600" size={20} />
            <span className="text-2xl font-bold">{databaseStats.categories}</span>
          </div>
          <p className="text-sm text-gray-600">Categories</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <Bot className="text-primary-600" size={20} />
            <span className="text-sm font-medium text-green-600">Active</span>
          </div>
          <p className="text-sm text-gray-600">{databaseStats.matchingAlgorithm}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-sm text-gray-500">{databaseStats.lastUpdated}</span>
          </div>
          <p className="text-sm text-gray-600">Last Updated</p>
        </div>
      </div>

      {/* RFP Selection */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Active RFP for Matching</h3>
        <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
          <div>
            <h4 className="font-medium text-primary-900">{selectedRFP}</h4>
            <p className="text-sm text-primary-700">Mumbai Metro Line 3 - HT Cables Supply</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Ready for Matching
            </span>
          </div>
        </div>
      </div>

      {/* Product Matching Results */}
      <div className="space-y-6">
        {rfpProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl p-6 card-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Package className="mr-2" size={20} />
                {product.productName}
              </h3>
              <p className="text-sm text-gray-500 mt-1">Quantity Required: {product.quantity}</p>
            </div>

            {/* RFP Specifications */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">RFP Specifications</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs text-gray-500">{key}</p>
                    <p className="font-medium text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Matched Products */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Top 3 Matched SKUs</h4>
              <div className="space-y-3">
                {product.matchedProducts.map((match, idx) => (
                  <div key={match.sku} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-500">#{idx + 1}</span>
                          <h5 className="font-medium text-gray-900">{match.name}</h5>
                          <span className="text-xs text-gray-500">SKU: {match.sku}</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchColor(match.matchScore)}`}>
                        {match.matchScore}% Match
                      </div>
                    </div>

                    {/* Specification Comparison */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                      {Object.entries(match.specs).map(([key, value]) => (
                        <div key={key}>
                          <p className="text-gray-500">{key}</p>
                          <p className={`font-medium ${getSpecMatch(product.specifications[key], value)}`}>
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {idx === 0 && (
                      <div className="mt-3 flex items-center text-xs text-green-600">
                        <CheckCircle size={14} className="mr-1" />
                        Recommended SKU
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex justify-end space-x-3">
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Request Custom SKU
              </button>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Confirm Selection
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Final Product Selection Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RFP Product</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Selected SKU</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Match Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Quantity</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {rfpProducts.map((product) => (
                <tr key={product.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm">{product.productName}</td>
                  <td className="py-3 px-4 text-sm font-medium">{product.matchedProducts[0].sku}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getMatchColor(product.matchedProducts[0].matchScore)}`}>
                      {product.matchedProducts[0].matchScore}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{product.quantity}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Matched
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex justify-end">
          <button 
            onClick={() => {
              const technicalData = {
                matchedProducts: rfpProducts.map(p => ({
                  rfpProduct: p.productName,
                  matchedSKU: p.matchedProducts[0].sku,
                  productName: p.matchedProducts[0].name,
                  matchScore: p.matchedProducts[0].matchScore,
                  quantity: p.quantity,
                  specs: p.matchedProducts[0].specs
                }))
              }
              technicalAgentComplete(technicalData)
              setTimeout(() => navigate('/pricing'), 500)
            }}
            className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
          >
            <Zap size={20} />
            <span>Send to Pricing Agent</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default TechnicalAgent
