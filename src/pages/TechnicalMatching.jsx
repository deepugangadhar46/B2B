import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Package,
  CheckCircle,
  AlertCircle,
  Filter,
  Edit,
  Flag,
  Download,
  ArrowRight
} from 'lucide-react'

const TechnicalMatching = () => {
  const { id } = useParams()
  const [filterThreshold, setFilterThreshold] = useState(70)
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [showOverrideModal, setShowOverrideModal] = useState(false)

  const requirements = [
    {
      id: 1,
      spec: 'HT Cable 11kV XLPE',
      quantity: '5000 meters',
      voltage: '11 kV',
      insulation: 'XLPE',
      conductor: 'Aluminum',
      crossSection: '185 sq.mm',
      standard: 'IS 7098'
    },
    {
      id: 2,
      spec: 'Control Cable 1.1kV',
      quantity: '3000 meters',
      voltage: '1.1 kV',
      insulation: 'PVC',
      conductor: 'Copper',
      crossSection: '2.5 sq.mm',
      standard: 'IS 1554'
    },
    {
      id: 3,
      spec: 'Cable Glands M20',
      quantity: '500 units',
      material: 'Brass',
      ipRating: 'IP65',
      threadSize: 'M20',
      standard: 'IS 14255'
    }
  ]

  const matches = [
    {
      requirementId: 1,
      products: [
        {
          id: 'HTC-11KV-AL-185',
          name: 'HT Cable 11kV XLPE Aluminum',
          confidence: 98,
          matchType: 'Exact',
          specs: { voltage: '11 kV', insulation: 'XLPE', conductor: 'Aluminum', crossSection: '185 sq.mm' },
          stock: 'In Stock (8500m)',
          unitPrice: '₹2,850/meter',
          leadTime: '2 weeks'
        },
        {
          id: 'HTC-11KV-CU-185',
          name: 'HT Cable 11kV XLPE Copper',
          confidence: 92,
          matchType: 'Close',
          specs: { voltage: '11 kV', insulation: 'XLPE', conductor: 'Copper', crossSection: '185 sq.mm' },
          stock: 'In Stock (5200m)',
          unitPrice: '₹3,200/meter',
          leadTime: '1 week'
        },
        {
          id: 'HTC-11KV-AL-150',
          name: 'HT Cable 11kV XLPE Aluminum 150mm',
          confidence: 78,
          matchType: 'Alternate',
          specs: { voltage: '11 kV', insulation: 'XLPE', conductor: 'Aluminum', crossSection: '150 sq.mm' },
          stock: 'In Stock (10000m)',
          unitPrice: '₹2,450/meter',
          leadTime: 'Immediate'
        }
      ]
    },
    {
      requirementId: 2,
      products: [
        {
          id: 'CC-1KV-12C-2.5',
          name: 'Control Cable 1.1kV 12 Core 2.5mm',
          confidence: 96,
          matchType: 'Exact',
          specs: { voltage: '1.1 kV', cores: '12', crossSection: '2.5 sq.mm', insulation: 'PVC' },
          stock: 'In Stock (4500m)',
          unitPrice: '₹450/meter',
          leadTime: '1 week'
        },
        {
          id: 'CC-1KV-16C-2.5',
          name: 'Control Cable 1.1kV 16 Core 2.5mm',
          confidence: 85,
          matchType: 'Close',
          specs: { voltage: '1.1 kV', cores: '16', crossSection: '2.5 sq.mm', insulation: 'PVC' },
          stock: 'In Stock (3200m)',
          unitPrice: '₹520/meter',
          leadTime: '2 weeks'
        }
      ]
    },
    {
      requirementId: 3,
      products: [
        {
          id: 'CG-M20-BR-IP65',
          name: 'Cable Gland M20 Brass IP65',
          confidence: 99,
          matchType: 'Exact',
          specs: { size: 'M20', material: 'Brass', ipRating: 'IP65' },
          stock: 'In Stock (1200 units)',
          unitPrice: '₹180/unit',
          leadTime: 'Immediate'
        }
      ]
    }
  ]

  const filteredMatches = matches.map(match => ({
    ...match,
    products: match.products.filter(p => p.confidence >= filterThreshold)
  }))

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-600 bg-green-50'
    if (confidence >= 75) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getMatchTypeColor = (type) => {
    switch(type) {
      case 'Exact': return 'bg-green-100 text-green-700'
      case 'Close': return 'bg-yellow-100 text-yellow-700'
      case 'Alternate': return 'bg-blue-100 text-blue-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Technical Matching</h2>
          <p className="text-gray-500 mt-1">Match RFP requirements with company products</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Report</span>
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="flex items-center space-x-4">
          <Filter size={20} className="text-gray-600" />
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Confidence Score: {filterThreshold}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filterThreshold}
              onChange={(e) => setFilterThreshold(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Showing matches above {filterThreshold}%</p>
          </div>
        </div>
      </div>

      {/* Requirements and Matches */}
      <div className="space-y-6">
        {filteredMatches.map((match, idx) => {
          const requirement = requirements.find(r => r.id === match.requirementId)
          return (
            <div key={match.requirementId} className="bg-white rounded-xl card-shadow overflow-hidden">
              {/* Requirement Header */}
              <div className="bg-gradient-to-r from-primary-50 to-primary-100 p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{requirement.spec}</h3>
                    <p className="text-sm text-gray-600 mt-1">Quantity: {requirement.quantity}</p>
                  </div>
                  <span className="px-3 py-1 bg-primary-500 text-white rounded-full text-sm font-medium">
                    Req #{match.requirementId}
                  </span>
                </div>

                {/* Specification Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  {Object.entries(requirement).map(([key, value]) => {
                    if (key === 'id' || key === 'spec' || key === 'quantity') return null
                    return (
                      <div key={key}>
                        <p className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                        <p className="font-medium text-gray-900">{value}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Matched Products */}
              <div className="p-6">
                {match.products.length === 0 ? (
                  <div className="text-center py-8">
                    <AlertCircle className="mx-auto text-yellow-500 mb-2" size={32} />
                    <p className="text-gray-600">No matches found above {filterThreshold}% confidence</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {match.products.map((product, pIdx) => (
                      <div
                        key={product.id}
                        onClick={() => setSelectedMatch(product)}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                          selectedMatch?.id === product.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{product.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{product.id}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchTypeColor(product.matchType)}`}>
                              {product.matchType}
                            </div>
                            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getConfidenceColor(product.confidence)}`}>
                              {product.confidence}%
                            </div>
                          </div>
                        </div>

                        {/* Product Specs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 text-sm">
                          {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="bg-gray-50 p-2 rounded">
                              <p className="text-gray-600 text-xs capitalize">{key}</p>
                              <p className="font-medium text-gray-900">{value}</p>
                            </div>
                          ))}
                        </div>

                        {/* Availability and Pricing */}
                        <div className="grid grid-cols-3 gap-4 text-sm border-t border-gray-200 pt-3">
                          <div>
                            <p className="text-gray-600">Stock</p>
                            <p className="font-medium text-green-600">{product.stock}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Unit Price</p>
                            <p className="font-medium text-gray-900">{product.unitPrice}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Lead Time</p>
                            <p className="font-medium text-gray-900">{product.leadTime}</p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                          <button className="flex-1 px-3 py-1 bg-primary-50 text-primary-600 rounded hover:bg-primary-100 transition-colors text-sm font-medium flex items-center justify-center space-x-1">
                            <CheckCircle size={16} />
                            <span>Select</span>
                          </button>
                          <button
                            onClick={() => setShowOverrideModal(true)}
                            className="flex-1 px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
                          >
                            <Edit size={16} />
                            <span>Override</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Flag for Review Button */}
                <button className="w-full mt-4 px-4 py-2 border-2 border-yellow-400 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors font-medium flex items-center justify-center space-x-2">
                  <Flag size={18} />
                  <span>Flag for Technical Review</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Override Modal */}
      {showOverrideModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">Manual Override</h3>
              <p className="text-sm text-gray-600 mt-1">Adjust the product match for this requirement</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Alternative Product</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option>HTC-11KV-AL-185 (Current)</option>
                  <option>HTC-11KV-CU-185</option>
                  <option>HTC-11KV-AL-150</option>
                  <option>Custom Product</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Override</label>
                <textarea
                  placeholder="Explain why you're changing this match..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows="3"
                ></textarea>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowOverrideModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium flex items-center justify-center space-x-2">
                  <span>Save Override</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TechnicalMatching
