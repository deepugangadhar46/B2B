import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Home, 
  Search, 
  Settings, 
  Package, 
  DollarSign, 
  FileText,
  Menu,
  X,
  Bot,
  Activity,
  ChevronRight,
  Bell,
  User,
  Moon,
  Sun,
  BarChart3,
  Zap,
  AlertCircle,
  TrendingUp,
  LogOut,
  Send
} from 'lucide-react'

const Layout = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  // Frontend-only placeholders for role and alerts
  const currentUser = {
    name: 'Pooja Sharma',
    role: 'Management', // Sales / Technical / Pricing / Management
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  const notifications = [
    {
      id: 1,
      type: 'rfp',
      message: 'New RFP identified: Mumbai Metro Line 3',
      time: '5 min ago',
    },
    {
      id: 2,
      type: 'deadline',
      message: 'RFP-2024-002 due in 48 hours',
      time: '1 hr ago',
    },
    {
      id: 3,
      type: 'agent',
      message: 'Technical Agent completed matching for 2 RFPs',
      time: '2 hrs ago',
    },
  ]

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'RFP Discovery', href: '/discovery', icon: Search },
    { name: 'Sales Agent', href: '/sales', icon: TrendingUp },
    { name: 'Main Agent', href: '/main', icon: Bot },
    { name: 'Technical Agent', href: '/technical', icon: Package },
    { name: 'Pricing Agent', href: '/pricing', icon: DollarSign },
    { name: 'Workflow Timeline', href: '/workflow', icon: Zap },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Forecasting', href: '/forecasting', icon: TrendingUp },
    { name: 'Anomaly Detection', href: '/anomaly-detection', icon: AlertCircle },
    { name: 'Final Report', href: '/final-report', icon: FileText },
    { name: 'Submissions', href: '/submissions', icon: Send },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
                <Bot className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">RFP Automation System</h1>
                <p className="text-xs text-gray-500">Agentic AI-Powered B2B Solution</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 relative">
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full">
              <Activity size={14} />
              <span className="text-sm font-medium">System Active</span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={18} className="text-gray-600" /> : <Moon size={18} className="text-gray-600" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen)
                  setProfileOpen(false)
                }}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Bell size={18} className="text-gray-600" />
                {notifications.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">Notifications</span>
                    <span className="text-xs text-gray-400">Frontend demo only</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((item) => (
                      <div key={item.id} className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
                        <p className="text-sm text-gray-800">{item.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="px-4 py-6 text-center text-xs text-gray-400">No new alerts</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen)
                  setNotificationsOpen(false)
                }}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-semibold">
                  {currentUser.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs text-gray-500">Logged in as</p>
                  <p className="text-sm font-medium text-gray-900">{currentUser.role}</p>
                </div>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-semibold">
                      {currentUser.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
                      <p className="text-xs text-gray-500">Role: {currentUser.role}</p>
                    </div>
                  </div>
                  <div className="py-2">
                    <Link to="/settings" className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2 block">
                      <User size={16} />
                      <span>View Profile & Settings</span>
                    </Link>
                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                      Switch Role (Demo Only)
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2 border-t border-gray-100 mt-2 pt-2"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex pt-[73px]">
        {/* Sidebar */}
        <aside className={`fixed left-0 top-[73px] bottom-0 z-40 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0'
        } overflow-hidden`}>
          <div className="h-full bg-white border-r border-gray-200 flex flex-col">
            {/* Scrollable Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon size={20} />
                    <span>{item.name}</span>
                    {isActive && <ChevronRight size={16} className="ml-auto" />}
                  </Link>
                )
              })}
            </nav>

            {/* Fixed AI Agents Status */}
            <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg m-4 border border-primary-200">
              <h3 className="font-semibold text-primary-900 mb-2">AI Agents Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-700">Sales Agent</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-700">Technical Agent</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-700">Pricing Agent</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? 'ml-64' : 'ml-0'
        }`}>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
