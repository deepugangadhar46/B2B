import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { WorkflowProvider } from './context/WorkflowContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SalesAgent from './pages/SalesAgent'
import MainAgent from './pages/MainAgent'
import TechnicalAgent from './pages/TechnicalAgent'
import PricingAgent from './pages/PricingAgent'
import RFPDetails from './pages/RFPDetails'
import FinalReport from './pages/FinalReport'
import Settings from './pages/Settings'
import RFPDiscovery from './pages/RFPDiscovery'
import TechnicalMatching from './pages/TechnicalMatching'
import PricingIntelligence from './pages/PricingIntelligence'
import WinProbability from './pages/WinProbability'
import WorkflowTimeline from './pages/WorkflowTimeline'
import AnalyticsDashboard from './pages/AnalyticsDashboard'
import ForecastingEngine from './pages/ForecastingEngine'
import AnomalyDetection from './pages/AnomalyDetection'
import Submissions from './pages/Submissions'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('user')
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Listen for storage changes (when user logs in from another tab/window)
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem('user'))
    }
    // Listen for custom login event
    const handleUserLoggedIn = () => {
      setIsAuthenticated(true)
    }
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('userLoggedIn', handleUserLoggedIn)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('userLoggedIn', handleUserLoggedIn)
    }
  }, [])

  if (loading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-xl">Loading...</div>
    </div>
  }

  return (
    <Router>
      <WorkflowProvider>
        {isAuthenticated ? (
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/discovery" element={<RFPDiscovery />} />
              <Route path="/sales" element={<SalesAgent />} />
              <Route path="/main" element={<MainAgent />} />
              <Route path="/technical" element={<TechnicalAgent />} />
              <Route path="/technical-matching/:id" element={<TechnicalMatching />} />
              <Route path="/pricing" element={<PricingAgent />} />
              <Route path="/pricing-intelligence/:id" element={<PricingIntelligence />} />
              <Route path="/win-probability/:id" element={<WinProbability />} />
              <Route path="/rfp/:id" element={<RFPDetails />} />
              <Route path="/workflow" element={<WorkflowTimeline />} />
              <Route path="/analytics" element={<AnalyticsDashboard />} />
              <Route path="/forecasting" element={<ForecastingEngine />} />
              <Route path="/anomaly-detection" element={<AnomalyDetection />} />
              <Route path="/final-report" element={<FinalReport />} />
              <Route path="/submissions" element={<Submissions />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Layout>
        ) : (
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </WorkflowProvider>
    </Router>
  )
}

export default App
