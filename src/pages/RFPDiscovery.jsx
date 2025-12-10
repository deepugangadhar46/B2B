import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Filter,
  ChevronDown,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  Eye,
  X,
  Download,
  Plus
} from 'lucide-react'

const RFPDiscovery = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState({
    source: [],
    region: [],
    industry: [],
    deadline: 'all',
    relevanceMin: 0
  })
  const [showFilters, setShowFilters] = useState(false)
  const [selectedRFP, setSelectedRFP] = useState(null)
  const [viewMode, setViewMode] = useState('list') // list or preview

  const sources = ['GeM', 'CPPP', 'Email', 'Website']
  const regions = ['North', 'South', 'East', 'West', 'Central']
  const industries = ['Infrastructure', 'Energy', 'Manufacturing', 'Telecom', 'Government']

  const rfpData = [
    {
      id: 'RFP-2024-001',
      title: 'Supply of HT Cables for Mumbai Metro Line 3',
      client: 'Maharashtra State Electricity Board',
      source: 'GeM',
      region: 'West',
      industry: 'Infrastructure',
      publishDate: '2024-01-15',
      deadline: '2024-02-15',
      relevanceScore: 92,
      status: 'New',
      value: '₹12.5M',
      summary: 'High voltage cables for metro rail project. Excellent match with our product portfolio.'
    },
    {
      id: 'RFP-2024-002',
      title: 'Control Systems for Power Distribution',
      client: 'Delhi Metro Rail Corporation',
      source: 'CPPP',
      region: 'North',
      industry: 'Energy',
      publishDate: '2024-01-18',
      deadline: '2024-02-20',
      relevanceScore: 87,
      status: 'Reviewed',
      value: '₹8.3M',
      summary: 'Advanced control systems for power distribution network. Technical match: 87%'
    },
    {
      id: 'RFP-2024-003',
      title: 'Industrial Equipment Supply',
      client: 'Gujarat Industrial Development',
      source: 'Email',
      region: 'West',
      industry: 'Manufacturing',
      publishDate: '2024-01-20',
      deadline: '2024-02-25',
      relevanceScore: 95,
      status: 'New',
      value: '₹15.7M',
      summary: 'Complete industrial equipment package. Perfect match for our manufacturing division.'
    },
    {
      id: 'RFP-2024-004',
      title: 'Telecom Infrastructure Upgrade',
      client: 'Bharti Airtel Limited',
      source: 'Website',
      region: 'South',
      industry: 'Telecom',
      publishDate: '2024-01-22',
      deadline: '2024-03-01',
      relevanceScore: 72,
      status: 'Assigned',
      value: '₹22.1M',
      summary: 'Network infrastructure upgrade project. Moderate relevance.'
    },
    {
      id: 'RFP-2024-005',
      title: 'Cable Manufacturing Equipment',
      client: 'Central Electricity Authority',
      source: 'GeM',
      region: 'Central',
      industry: 'Energy',
      publishDate: '2024-01-25',
      deadline: '2024-03-10',
      relevanceScore: 88,
      status: 'New',
      value: '₹18.9M',
      summary: 'Specialized cable manufacturing equipment. Strong technical alignment.'
    }
  ]

  const filteredRFPs = rfpData.filter(rfp => {
    const matchesSearch = rfp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rfp.client.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesSource = selectedFilters.source.length === 0 || 
                         selectedFilters.source.includes(rfp.source)
    
    const matchesRegion = selectedFilters.region.length === 0 || 
                         selectedFilters.region.includes(rfp.region)
    
    const matchesIndustry = selectedFilters.industry.length === 0 || 
                           selectedFilters.industry.includes(rfp.industry)
    
    const matchesRelevance = rfp.relevanceScore >= selectedFilters.relevanceMin

    const now = new Date()
    const deadline = new Date(rfp.deadline)
    const daysUntilDeadline = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24))
    
    let matchesDeadline = true
    if (selectedFilters.deadline === 'week') matchesDeadline = daysUntilDeadline <= 7
    if (selectedFilters.deadline === 'month') matchesDeadline = daysUntilDeadline <= 30
    if (selectedFilters.deadline === 'urgent') matchesDeadline = daysUntilDeadline <= 3

    return matchesSearch && matchesSource && matchesRegion && matchesIndustry && matchesRelevance && matchesDeadline
  })

  const toggleFilter = (type, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value]
    }))
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return 'bg-blue-100 text-blue-700'
      case 'Reviewed': return 'bg-purple-100 text-purple-700'
      case 'Assigned': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getDaysUntilDeadline = (deadline) => {
    const now = new Date()
    const deadlineDate = new Date(deadline)
    const days = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24))
    return days
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">RFP Discovery</h2>
          <p className="text-gray-500 mt-1">Find and analyze new RFP opportunities</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Custom RFP</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search RFPs by title, client, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Filter size={20} />
            <span>Filters</span>
            {(selectedFilters.source.length > 0 || selectedFilters.region.length > 0 || 
              selectedFilters.industry.length > 0) && (
              <span className="ml-2 px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                {selectedFilters.source.length + selectedFilters.region.length + selectedFilters.industry.length}
              </span>
            )}
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="border-t border-gray-200 pt-4 space-y-4">
            {/* Source Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Source</label>
              <div className="flex flex-wrap gap-2">
                {sources.map(source => (
                  <button
                    key={source}
                    onClick={() => toggleFilter('source', source)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedFilters.source.includes(source)
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {source}
                  </button>
                ))}
              </div>
            </div>

            {/* Region Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <div className="flex flex-wrap gap-2">
                {regions.map(region => (
                  <button
                    key={region}
                    onClick={() => toggleFilter('region', region)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedFilters.region.includes(region)
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Industry Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              <div className="flex flex-wrap gap-2">
                {industries.map(industry => (
                  <button
                    key={industry}
                    onClick={() => toggleFilter('industry', industry)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedFilters.industry.includes(industry)
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            {/* Deadline Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Deadline</label>
              <select
                value={selectedFilters.deadline}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, deadline: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All</option>
                <option value="urgent">Urgent (3 days)</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>

            {/* Relevance Score Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Relevance Score: {selectedFilters.relevanceMin}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={selectedFilters.relevanceMin}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, relevanceMin: parseInt(e.target.value) }))}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* RFP List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl card-shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold">RFPs Found: {filteredRFPs.length}</h3>
              <button className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1">
                <Download size={16} />
                <span>Export</span>
              </button>
            </div>

            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {filteredRFPs.map(rfp => (
                <div
                  key={rfp.id}
                  onClick={() => setSelectedRFP(rfp)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors border-l-4 ${
                    selectedRFP?.id === rfp.id ? 'border-primary-500 bg-primary-50' : 'border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 hover:text-primary-600">{rfp.title}</h4>
                      <p className="text-sm text-gray-600">{rfp.client}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(rfp.status)}`}>
                      {rfp.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <MapPin size={16} />
                      <span>{rfp.region}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{getDaysUntilDeadline(rfp.deadline)} days left</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign size={16} />
                      <span>{rfp.value}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${rfp.relevanceScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">{rfp.relevanceScore}%</span>
                    </div>
                    <Eye size={16} className="text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RFP Preview Panel */}
        {selectedRFP && (
          <div className="bg-white rounded-xl card-shadow overflow-hidden sticky top-6">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">Preview</h3>
              <button
                onClick={() => setSelectedRFP(null)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{selectedRFP.title}</h4>
                <p className="text-sm text-gray-600">{selectedRFP.client}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Source:</span>
                  <span className="font-medium">{selectedRFP.source}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Industry:</span>
                  <span className="font-medium">{selectedRFP.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Value:</span>
                  <span className="font-medium">{selectedRFP.value}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Deadline:</span>
                  <span className="font-medium">{selectedRFP.deadline}</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">{selectedRFP.summary}</p>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${selectedRFP.relevanceScore}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">{selectedRFP.relevanceScore}%</span>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <button
                  onClick={() => navigate(`/rfp/${selectedRFP.id}`)}
                  className="flex-1 px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium"
                >
                  View Details
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  Assign
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RFPDiscovery
