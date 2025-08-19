import { useState } from 'react'

const DataExport = () => {
  const [showExport, setShowExport] = useState(false)
  const [exportStatus, setExportStatus] = useState('')

  const exportData = () => {
    try {
      const data = {
        tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
        notes: JSON.parse(localStorage.getItem('notes') || '[]'),
        reminders: JSON.parse(localStorage.getItem('reminders') || '[]'),
        streakData: JSON.parse(localStorage.getItem('streakData') || '{}'),
        darkMode: JSON.parse(localStorage.getItem('darkMode') || 'false'),
        exportDate: new Date().toISOString()
      }

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `studysync-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      setExportStatus('Data exported successfully!')
      setTimeout(() => setExportStatus(''), 3000)
    } catch (error) {
      setExportStatus('Export failed. Please try again.')
      setTimeout(() => setExportStatus(''), 3000)
    }
  }

  const importData = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        
        if (data.tasks) localStorage.setItem('tasks', JSON.stringify(data.tasks))
        if (data.notes) localStorage.setItem('notes', JSON.stringify(data.notes))
        if (data.reminders) localStorage.setItem('reminders', JSON.stringify(data.reminders))
        if (data.streakData) localStorage.setItem('streakData', JSON.stringify(data.streakData))
        if (data.darkMode !== undefined) localStorage.setItem('darkMode', JSON.stringify(data.darkMode))
        
        setExportStatus('Data imported successfully! Please refresh the page.')
        setTimeout(() => setExportStatus(''), 3000)
      } catch (error) {
        setExportStatus('Invalid file format. Please select a valid backup file.')
        setTimeout(() => setExportStatus(''), 3000)
      }
    }
    reader.readAsText(file)
  }

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear()
      setExportStatus('All data cleared. Please refresh the page.')
      setTimeout(() => setExportStatus(''), 3000)
    }
  }

  if (!showExport) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Data Management
          </h3>
          <button
            onClick={() => setShowExport(false)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Export Data</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Download all your data as a backup file
            </p>
            <button
              onClick={exportData}
              className="btn-primary w-full"
            >
              📥 Export Data
            </button>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Import Data</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Restore data from a backup file
            </p>
            <label className="btn-secondary w-full cursor-pointer flex items-center justify-center">
              📤 Import Data
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </label>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Danger Zone</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Permanently delete all your data
            </p>
            <button
              onClick={clearAllData}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
            >
              🗑️ Clear All Data
            </button>
          </div>

          {exportStatus && (
            <div className={`p-3 rounded-lg text-sm ${
              exportStatus.includes('successfully') 
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
            }`}>
              {exportStatus}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DataExport 