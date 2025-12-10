import React, { useState } from 'react'
import {
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  FileText,
  Clock
} from 'lucide-react'

const PDFViewer = ({ isOpen, onClose, document }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(100)
  const [selectedVersion, setSelectedVersion] = useState('latest')

  const versions = [
    { id: 'latest', name: 'Latest Version', date: '2024-01-25', size: '2.4 MB' },
    { id: 'v2', name: 'Version 2', date: '2024-01-24', size: '2.3 MB' },
    { id: 'v1', name: 'Version 1', date: '2024-01-23', size: '2.2 MB' }
  ]

  const totalPages = 12

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <FileText className="text-primary-600" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{document?.name || 'Document'}</h3>
              <p className="text-sm text-gray-600">{document?.size || '2.4 MB'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Main Viewer */}
          <div className="flex-1 bg-gray-100 flex flex-col">
            {/* Document Preview */}
            <div className="flex-1 overflow-auto flex items-center justify-center p-4">
              <div
                className="bg-white rounded-lg shadow-lg"
                style={{ width: `${zoom}%`, maxWidth: '100%' }}
              >
                <div className="aspect-[8.5/11] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <FileText size={48} className="text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Page {currentPage} of {totalPages}</p>
                    <p className="text-sm text-gray-500 mt-2">PDF Preview</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-white border-t border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} />
                </button>
                <input
                  type="number"
                  value={currentPage}
                  onChange={(e) => setCurrentPage(Math.min(totalPages, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-12 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span className="text-sm text-gray-600">of {totalPages}</span>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setZoom(Math.max(50, zoom - 10))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ZoomOut size={20} />
                </button>
                <span className="text-sm text-gray-600 w-12 text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom(Math.min(200, zoom + 10))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ZoomIn size={20} />
                </button>
              </div>

              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <Download size={18} />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Sidebar - Version History */}
          <div className="w-64 bg-white border-l border-gray-200 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Version History</h4>
              <div className="space-y-2">
                {versions.map(version => (
                  <button
                    key={version.id}
                    onClick={() => setSelectedVersion(version.id)}
                    className={`w-full p-3 rounded-lg text-left transition-colors ${
                      selectedVersion === version.id
                        ? 'bg-primary-50 border border-primary-500'
                        : 'bg-gray-50 border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-medium text-sm text-gray-900">{version.name}</p>
                    <div className="flex items-center space-x-1 text-xs text-gray-600 mt-1">
                      <Clock size={12} />
                      <span>{version.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{version.size}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Document Info */}
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 mb-4">Document Info</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Type</p>
                  <p className="font-medium text-gray-900">PDF Document</p>
                </div>
                <div>
                  <p className="text-gray-600">Pages</p>
                  <p className="font-medium text-gray-900">{totalPages}</p>
                </div>
                <div>
                  <p className="text-gray-600">Created</p>
                  <p className="font-medium text-gray-900">2024-01-25</p>
                </div>
                <div>
                  <p className="text-gray-600">Modified</p>
                  <p className="font-medium text-gray-900">2024-01-25</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PDFViewer
