import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft,
  FileText,
  Calendar,
  DollarSign,
  Package,
  CheckCircle,
  Clock,
  Download,
  Send,
  User,
  Building,
  MapPin,
  MessageCircle,
  AlertCircle,
  Eye,
  FileCode,
  BarChart3
} from 'lucide-react'

const RFPDetails = () => {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const [comments, setComments] = useState([
    { id: 1, author: 'Rajesh Kumar', role: 'Technical Lead', message: 'Spec match looks good. All SKUs are in stock.', time: '2 hours ago', avatar: 'RK' },
    { id: 2, author: 'Priya Sharma', role: 'Pricing Manager', message: 'Pricing is competitive. Recommend 12% margin.', time: '1 hour ago', avatar: 'PS' }
  ])
  const [newComment, setNewComment] = useState('')

  const rfpData = {
    id: 'RFP-2024-001',
    title: 'Supply of HT Cables for Mumbai Metro Line 3',
    client: {
      name: 'Maharashtra State Electricity Board',
      type: 'Government PSU',
      location: 'Mumbai, Maharashtra',
      contact: 'procurement@mseb.gov.in'
    },
    project: {
      name: 'Mumbai Metro Line 3 Project',
      value: '₹12.5M',
      duration: '18 months',
      startDate: '2024-03-01',
      endDate: '2025-08-31'
    },
    timeline: {
      published: '2024-01-15',
      deadline: '2024-02-15',
      prebidMeeting: '2024-01-25',
      technicalBidOpening: '2024-02-20',
      financialBidOpening: '2024-02-25',
      awardDate: '2024-03-01'
    },
    status: {
      current: 'Technical Evaluation',
      progress: 65,
      stages: [
        { name: 'RFP Identified', completed: true },
        { name: 'Technical Matching', completed: true },
        { name: 'Pricing Calculated', completed: true },
        { name: 'Response Prepared', completed: false },
        { name: 'Submitted', completed: false }
      ]
    },
    products: [
      {
        name: 'HT Cable 11kV XLPE',
        quantity: '5000 meters',
        matchedSKU: 'HTC-11KV-AL-185',
        matchScore: 95,
        unitPrice: '₹2,850/meter',
        totalPrice: '₹1.43Cr'
      },
      {
        name: 'Control Cable 1.1kV',
        quantity: '3000 meters',
        matchedSKU: 'CC-1KV-12C-2.5',
        matchScore: 92,
        unitPrice: '₹450/meter',
        totalPrice: '₹13.5L'
      }
    ],
    documents: [
      { name: 'RFP Document.pdf', size: '2.4 MB', type: 'pdf' },
      { name: 'Technical Specifications.xlsx', size: '456 KB', type: 'excel' },
      { name: 'Terms and Conditions.pdf', size: '1.2 MB', type: 'pdf' },
      { name: 'BOQ Template.xlsx', size: '234 KB', type: 'excel' }
    ],
    agentAnalysis: {
      sales: {
        score: 92,
        notes: 'High priority RFP with excellent match to our product portfolio'
      },
      technical: {
        score: 94,
        notes: 'All required SKUs available in stock with 95%+ specification match'
      },
      pricing: {
        score: 88,
        notes: 'Competitive pricing with 12% margin. Market analysis suggests good win probability'
      }
    }
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Eye },
    { id: 'requirements', name: 'Requirements', icon: FileCode },
    { id: 'technical', name: 'Technical Match', icon: Package },
    { id: 'pricing', name: 'Pricing Insights', icon: DollarSign },
    { id: 'risks', name: 'Risks', icon: AlertCircle },
    { id: 'history', name: 'History', icon: BarChart3 }
  ]

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([...comments, {
        id: comments.length + 1,
        author: 'You',
        role: 'Management',
        message: newComment,
        time: 'just now',
        avatar: 'Y'
      }])
      setNewComment('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1">
          <Link to="/discovery" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900">{rfpData.id}</h2>
            <p className="text-gray-500 mt-1">{rfpData.title}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <p className="text-xs text-purple-700 font-medium">Win Probability</p>
            <p className="text-2xl font-bold text-purple-600">78%</p>
            <p className="text-xs text-purple-600 mt-1">↑ 5% vs avg</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Download size={20} />
            <span>Export</span>
          </button>
          <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
            <Send size={20} />
            <span>Submit Response</span>
          </button>
        </div>
      </div>

      {/* Status Progress */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Response Progress</h3>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>{rfpData.status.current}</span>
            <span>{rfpData.status.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${rfpData.status.progress}%` }}
            ></div>
          </div>
        </div>
        <div className="flex justify-between">
          {rfpData.status.stages.map((stage, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                stage.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                {stage.completed ? <CheckCircle size={20} /> : <Clock size={20} />}
              </div>
              <span className="text-xs text-gray-600 mt-2 text-center">{stage.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl card-shadow overflow-hidden">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Content with Comments Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl p-6 card-shadow">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Building className="mr-2" size={20} />
                      Client Information
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-500">Organization</p>
                        <p className="font-medium">{rfpData.client.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Type</p>
                        <p className="font-medium">{rfpData.client.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-medium flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {rfpData.client.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 card-shadow">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <FileText className="mr-2" size={20} />
                      Project Details
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-500">Project Name</p>
                        <p className="font-medium">{rfpData.project.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Contract Value</p>
                        <p className="font-medium text-green-600">{rfpData.project.value}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Duration</p>
                        <p className="font-medium">{rfpData.project.duration}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 card-shadow">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Calendar className="mr-2" size={20} />
                      Key Dates
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Submission</span>
                        <span className="text-sm font-medium text-orange-600">{rfpData.timeline.deadline}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Pre-bid</span>
                        <span className="text-sm font-medium">{rfpData.timeline.prebidMeeting}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Technical</span>
                        <span className="text-sm font-medium">{rfpData.timeline.technicalBidOpening}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-900 mb-3">Sales Analysis</h4>
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-blue-700">Score</span>
                        <span className="font-bold text-blue-900">{rfpData.agentAnalysis.sales.score}%</span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${rfpData.agentAnalysis.sales.score}%` }}></div>
                      </div>
                    </div>
                    <p className="text-sm text-blue-700">{rfpData.agentAnalysis.sales.notes}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                    <h4 className="font-semibold text-green-900 mb-3">Technical Analysis</h4>
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-green-700">Score</span>
                        <span className="font-bold text-green-900">{rfpData.agentAnalysis.technical.score}%</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: `${rfpData.agentAnalysis.technical.score}%` }}></div>
                      </div>
                    </div>
                    <p className="text-sm text-green-700">{rfpData.agentAnalysis.technical.notes}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                    <h4 className="font-semibold text-purple-900 mb-3">Pricing Analysis</h4>
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-purple-700">Score</span>
                        <span className="font-bold text-purple-900">{rfpData.agentAnalysis.pricing.score}%</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${rfpData.agentAnalysis.pricing.score}%` }}></div>
                      </div>
                    </div>
                    <p className="text-sm text-purple-700">{rfpData.agentAnalysis.pricing.notes}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'technical' && (
              <div className="bg-white rounded-xl p-6 card-shadow">
                <h3 className="text-lg font-semibold mb-4">Product Matching & Pricing</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RFP Product</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Matched SKU</th>
                        <th className="text-center py-3 px-4 text-sm font-medium text-gray-700">Match Score</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Quantity</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Unit Price</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rfpData.products.map((product, idx) => (
                        <tr key={idx} className="border-b border-gray-100">
                          <td className="py-3 px-4 text-sm">{product.name}</td>
                          <td className="py-3 px-4 text-sm font-medium">{product.matchedSKU}</td>
                          <td className="py-3 px-4 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              product.matchScore >= 90 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {product.matchScore}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-right">{product.quantity}</td>
                          <td className="py-3 px-4 text-sm text-right">{product.unitPrice}</td>
                          <td className="py-3 px-4 text-sm font-medium text-right">{product.totalPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="bg-white rounded-xl p-6 card-shadow">
                <h3 className="text-lg font-semibold mb-4">Pricing Insights</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                    <p className="text-sm text-green-700">Estimated Cost</p>
                    <p className="text-2xl font-bold text-green-600">₹75.2L</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                    <p className="text-sm text-blue-700">Suggested Price (12% margin)</p>
                    <p className="text-2xl font-bold text-blue-600">₹84.2L</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'requirements' && (
              <div className="bg-white rounded-xl p-6 card-shadow">
                <h3 className="text-lg font-semibold mb-4">RFP Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary-500 pl-4 py-2">
                    <p className="font-medium text-gray-900">Mandatory Requirements</p>
                    <ul className="text-sm text-gray-600 mt-2 space-y-1">
                      <li>• ISO 9001 certification required</li>
                      <li>• Minimum 5 years experience in similar projects</li>
                      <li>• Financial turnover ≥ ₹50 Cr in last 3 years</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'risks' && (
              <div className="bg-white rounded-xl p-6 card-shadow">
                <h3 className="text-lg font-semibold mb-4">Risks & Anomalies</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <AlertCircle className="text-yellow-600 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-yellow-900">Tight Deadline</p>
                      <p className="text-sm text-yellow-700">Only 21 days to submit response</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="bg-white rounded-xl p-6 card-shadow">
                <h3 className="text-lg font-semibold mb-4">History & Logs</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">RFP Identified</span>
                    <span className="text-gray-900 font-medium">2024-01-15 10:30 AM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Technical Matching Completed</span>
                    <span className="text-gray-900 font-medium">2024-01-20 02:15 PM</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Pricing Analysis Done</span>
                    <span className="text-gray-900 font-medium">2024-01-22 11:45 AM</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Comments Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl card-shadow overflow-hidden sticky top-6">
              <div className="p-4 border-b border-gray-200 flex items-center space-x-2">
                <MessageCircle size={20} className="text-primary-600" />
                <h4 className="font-semibold text-gray-900">Comments</h4>
                <span className="ml-auto text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                  {comments.length}
                </span>
              </div>

              <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                {comments.map(comment => (
                  <div key={comment.id} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-semibold">
                        {comment.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{comment.author}</p>
                        <p className="text-xs text-gray-500">{comment.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{comment.message}</p>
                    <p className="text-xs text-gray-400">{comment.time}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows="3"
                ></textarea>
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="w-full mt-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">Related Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {rfpData.documents.map((doc, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors cursor-pointer">
              <FileText className="text-gray-400 mb-2" size={24} />
              <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
              <p className="text-xs text-gray-500 mt-1">{doc.size}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RFPDetails
