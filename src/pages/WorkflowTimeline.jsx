import React, { useState } from 'react'
import {
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  GripVertical,
  Trash2,
  Edit,
  User,
  Download
} from 'lucide-react'

const WorkflowTimeline = () => {
  const [tasks, setTasks] = useState({
    discovery: [
      { id: 1, title: 'Scan RFP websites', assignee: 'Sales Team', dueDate: '2024-01-25', status: 'completed', priority: 'high' },
      { id: 2, title: 'Identify relevant RFPs', assignee: 'Sales Agent', dueDate: '2024-01-26', status: 'completed', priority: 'high' }
    ],
    techMatch: [
      { id: 3, title: 'Match products with specs', assignee: 'Technical Team', dueDate: '2024-01-27', status: 'in-progress', priority: 'high' },
      { id: 4, title: 'Verify SKU availability', assignee: 'Inventory', dueDate: '2024-01-28', status: 'pending', priority: 'medium' }
    ],
    pricing: [
      { id: 5, title: 'Calculate cost breakdown', assignee: 'Pricing Team', dueDate: '2024-01-29', status: 'pending', priority: 'high' },
      { id: 6, title: 'Analyze competitor pricing', assignee: 'Market Research', dueDate: '2024-01-30', status: 'pending', priority: 'medium' }
    ],
    approval: [
      { id: 7, title: 'Internal review', assignee: 'Management', dueDate: '2024-02-01', status: 'pending', priority: 'high' },
      { id: 8, title: 'Approval sign-off', assignee: 'Director', dueDate: '2024-02-02', status: 'pending', priority: 'high' }
    ],
    submission: [
      { id: 9, title: 'Prepare final document', assignee: 'Operations', dueDate: '2024-02-10', status: 'pending', priority: 'high' },
      { id: 10, title: 'Submit bid', assignee: 'Operations', dueDate: '2024-02-15', status: 'pending', priority: 'high' }
    ]
  })

  const [draggedTask, setDraggedTask] = useState(null)
  const [showNewTaskModal, setShowNewTaskModal] = useState(false)
  const [newTask, setNewTask] = useState({ title: '', assignee: '', dueDate: '', priority: 'medium' })

  const stages = [
    { id: 'discovery', name: 'Discovery', icon: '🔍', color: 'from-blue-500 to-blue-600' },
    { id: 'techMatch', name: 'Tech Match', icon: '⚙️', color: 'from-purple-500 to-purple-600' },
    { id: 'pricing', name: 'Pricing', icon: '💰', color: 'from-orange-500 to-orange-600' },
    { id: 'approval', name: 'Approval', icon: '✓', color: 'from-green-500 to-green-600' },
    { id: 'submission', name: 'Submission', icon: '📤', color: 'from-red-500 to-red-600' }
  ]

  const handleDragStart = (e, task, sourceStage) => {
    setDraggedTask({ task, sourceStage })
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, targetStage) => {
    e.preventDefault()
    if (draggedTask) {
      const { task, sourceStage } = draggedTask
      if (sourceStage !== targetStage) {
        setTasks(prev => ({
          ...prev,
          [sourceStage]: prev[sourceStage].filter(t => t.id !== task.id),
          [targetStage]: [...prev[targetStage], task]
        }))
      }
      setDraggedTask(null)
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700'
      case 'in-progress': return 'bg-blue-100 text-blue-700'
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'border-l-4 border-red-500'
      case 'medium': return 'border-l-4 border-yellow-500'
      case 'low': return 'border-l-4 border-green-500'
      default: return 'border-l-4 border-gray-500'
    }
  }

  const getDaysUntilDue = (dueDate) => {
    const now = new Date()
    const due = new Date(dueDate)
    const days = Math.ceil((due - now) / (1000 * 60 * 60 * 24))
    return days
  }

  const completionPercentage = Math.round(
    (Object.values(tasks).flat().filter(t => t.status === 'completed').length /
      Object.values(tasks).flat().length) * 100
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Workflow Timeline</h2>
          <p className="text-gray-500 mt-1">Manage RFP response workflow with Kanban board</p>
        </div>
        <button className="px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
          <Download size={20} />
          <span>Export Timeline</span>
        </button>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Overall Progress</h3>
          <span className="text-2xl font-bold text-primary-600">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{Object.values(tasks).flat().filter(t => t.status === 'completed').length}</p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{Object.values(tasks).flat().filter(t => t.status === 'in-progress').length}</p>
            <p className="text-sm text-gray-600">In Progress</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">{Object.values(tasks).flat().filter(t => t.status === 'pending').length}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="bg-gray-50 rounded-xl p-6 overflow-x-auto">
        <div className="flex gap-6 min-w-max">
          {stages.map(stage => (
            <div
              key={stage.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.id)}
              className="flex-shrink-0 w-80 bg-white rounded-lg card-shadow overflow-hidden"
            >
              {/* Stage Header */}
              <div className={`bg-gradient-to-r ${stage.color} p-4 text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{stage.icon}</span>
                    <h3 className="font-semibold">{stage.name}</h3>
                  </div>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm font-medium">
                    {tasks[stage.id].length}
                  </span>
                </div>
              </div>

              {/* Tasks */}
              <div className="p-4 space-y-3 min-h-[400px]">
                {tasks[stage.id].map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task, stage.id)}
                    className={`p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-move transition-all hover:shadow-md ${getPriorityColor(task.priority)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <GripVertical size={16} className="text-gray-400 mt-1" />
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>

                    <h4 className="font-semibold text-gray-900 mb-2">{task.title}</h4>

                    <div className="space-y-2 text-xs text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{task.assignee}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{task.dueDate}</span>
                        {getDaysUntilDue(task.dueDate) <= 3 && getDaysUntilDue(task.dueDate) > 0 && (
                          <span className="ml-auto text-red-600 font-medium">{getDaysUntilDue(task.dueDate)}d left</span>
                        )}
                        {getDaysUntilDue(task.dueDate) <= 0 && (
                          <span className="ml-auto text-red-600 font-medium">Overdue</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-2 py-1 text-xs text-primary-600 hover:bg-primary-50 rounded transition-colors flex items-center justify-center space-x-1">
                        <Edit size={14} />
                        <span>Edit</span>
                      </button>
                      <button className="flex-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors flex items-center justify-center space-x-1">
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add Task Button */}
                <button
                  onClick={() => setShowNewTaskModal(true)}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <Plus size={18} />
                  <span>Add Task</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline View */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Timeline View</h3>
        
        <div className="space-y-4">
          {Object.values(tasks).flat().sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).map(task => {
            const daysLeft = getDaysUntilDue(task.dueDate)
            return (
              <div key={task.id} className="flex items-center space-x-4 pb-4 border-b border-gray-200 last:border-b-0">
                <div className="w-32 text-sm font-medium text-gray-700">{task.dueDate}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{task.title}</h4>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{task.assignee}</p>
                </div>
                <div className="text-right">
                  {daysLeft > 0 ? (
                    <p className="text-sm font-medium text-gray-700">{daysLeft} days left</p>
                  ) : (
                    <p className="text-sm font-medium text-red-600">Overdue</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default WorkflowTimeline
