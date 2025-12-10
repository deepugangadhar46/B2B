import React, { createContext, useContext, useState, useEffect } from 'react'

const WorkflowContext = createContext()

export const useWorkflow = () => {
  const context = useContext(WorkflowContext)
  if (!context) {
    throw new Error('useWorkflow must be used within WorkflowProvider')
  }
  return context
}

const STORAGE_KEY = 'rfp_workflow_state'
const SUBMISSIONS_KEY = 'rfp_submissions'

export const WorkflowProvider = ({ children }) => {
  const [workflowState, setWorkflowState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {
      currentStep: 'sales', // sales -> main -> technical/pricing -> final
      selectedRFP: null,
      salesAgentData: null,
      mainAgentSummary: null,
      technicalAgentData: null,
      pricingAgentData: null,
      finalReport: null,
      workflowStatus: {
        sales: 'pending',
        main: 'waiting',
        technical: 'waiting',
        pricing: 'waiting',
        final: 'waiting'
      },
      submissionStatus: 'pending', // pending, submitted, won, lost
      submissionDate: null,
      outcome: null
    }
  })

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem(SUBMISSIONS_KEY)
    return saved ? JSON.parse(saved) : []
  })

  // Save workflow state to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workflowState))
  }, [workflowState])

  // Save submissions to localStorage
  useEffect(() => {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions))
  }, [submissions])

  // Sales Agent sends RFP to Main Agent
  const sendToMainAgent = (rfpData) => {
    setWorkflowState(prev => ({
      ...prev,
      currentStep: 'main',
      selectedRFP: rfpData,
      salesAgentData: {
        rfp: rfpData,
        timestamp: new Date().toISOString(),
        products: rfpData.products,
        testRequirements: rfpData.testRequirements
      },
      workflowStatus: {
        ...prev.workflowStatus,
        sales: 'completed',
        main: 'processing'
      }
    }))
  }

  // Main Agent processes and sends to Technical and Pricing
  const mainAgentProcess = (summary) => {
    setWorkflowState(prev => ({
      ...prev,
      currentStep: 'technical-pricing',
      mainAgentSummary: summary,
      workflowStatus: {
        ...prev.workflowStatus,
        main: 'completed',
        technical: 'processing',
        pricing: 'pending'
      }
    }))
  }

  // Technical Agent sends results to Main and Pricing
  const technicalAgentComplete = (technicalData) => {
    setWorkflowState(prev => ({
      ...prev,
      technicalAgentData: technicalData,
      workflowStatus: {
        ...prev.workflowStatus,
        technical: 'completed',
        pricing: 'processing'
      }
    }))
  }

  // Pricing Agent completes and sends to Main
  const pricingAgentComplete = (pricingData) => {
    setWorkflowState(prev => ({
      ...prev,
      currentStep: 'final',
      pricingAgentData: pricingData,
      workflowStatus: {
        ...prev.workflowStatus,
        pricing: 'completed',
        final: 'processing'
      }
    }))
  }

  // Generate Final Report
  const generateFinalReport = () => {
    const report = {
      rfpId: workflowState.selectedRFP?.id,
      rfpTitle: workflowState.selectedRFP?.title,
      client: workflowState.selectedRFP?.source,
      products: workflowState.technicalAgentData?.matchedProducts || [],
      pricing: workflowState.pricingAgentData || {},
      totalValue: workflowState.pricingAgentData?.finalPrice || 0,
      generatedAt: new Date().toISOString(),
      status: 'ready-to-submit'
    }
    
    setWorkflowState(prev => ({
      ...prev,
      finalReport: report,
      workflowStatus: {
        ...prev.workflowStatus,
        final: 'completed'
      }
    }))
    
    return report
  }

  // Submit RFP Response
  const submitRFP = () => {
    const submission = {
      id: `SUB-${Date.now()}`,
      rfpId: workflowState.selectedRFP?.id,
      rfpTitle: workflowState.selectedRFP?.title,
      client: workflowState.selectedRFP?.client,
      submissionDate: new Date().toISOString(),
      quotedValue: workflowState.pricingAgentData?.finalPrice || workflowState.finalReport?.totalValue || 0,
      status: 'submitted',
      outcome: null,
      winProbability: 68,
      technicalMatch: 94,
      competitiveness: 72
    }

    setWorkflowState(prev => ({
      ...prev,
      submissionStatus: 'submitted',
      submissionDate: new Date().toISOString()
    }))

    setSubmissions(prev => [submission, ...prev])
    return submission
  }

  // Record RFP Outcome
  const recordOutcome = (rfpId, outcome, notes = '') => {
    setSubmissions(prev =>
      prev.map(sub =>
        sub.rfpId === rfpId
          ? {
              ...sub,
              status: outcome,
              outcome: outcome,
              outcomeDate: new Date().toISOString(),
              notes: notes
            }
          : sub
      )
    )

    if (workflowState.selectedRFP?.id === rfpId) {
      setWorkflowState(prev => ({
        ...prev,
        submissionStatus: outcome,
        outcome: outcome
      }))
    }
  }

  // Reset workflow
  const resetWorkflow = () => {
    setWorkflowState({
      currentStep: 'sales',
      selectedRFP: null,
      salesAgentData: null,
      mainAgentSummary: null,
      technicalAgentData: null,
      pricingAgentData: null,
      finalReport: null,
      workflowStatus: {
        sales: 'pending',
        main: 'waiting',
        technical: 'waiting',
        pricing: 'waiting',
        final: 'waiting'
      },
      submissionStatus: 'pending',
      submissionDate: null,
      outcome: null
    })
  }

  // Get submission history
  const getSubmissionHistory = () => submissions

  // Get submission by RFP ID
  const getSubmissionByRFPId = (rfpId) => submissions.find(sub => sub.rfpId === rfpId)

  const value = {
    workflowState,
    sendToMainAgent,
    mainAgentProcess,
    technicalAgentComplete,
    pricingAgentComplete,
    generateFinalReport,
    submitRFP,
    recordOutcome,
    resetWorkflow,
    getSubmissionHistory,
    getSubmissionByRFPId,
    submissions
  }

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  )
}

export default WorkflowContext
