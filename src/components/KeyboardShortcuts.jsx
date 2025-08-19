import { useEffect, useState } from 'react'

const KeyboardShortcuts = ({ onAddTask, onToggleDarkMode, onSearchFocus }) => {
  const [showShortcuts, setShowShortcuts] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger shortcuts when typing in input fields
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return
      }

      // Ctrl/Cmd + K: Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        onSearchFocus?.()
      }

      // Ctrl/Cmd + N: Add new task
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault()
        onAddTask?.()
      }

      // Ctrl/Cmd + D: Toggle dark mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault()
        onToggleDarkMode?.()
      }

      // ?: Show shortcuts
      if (e.key === '?') {
        e.preventDefault()
        setShowShortcuts(true)
      }

      // Escape: Hide shortcuts
      if (e.key === 'Escape') {
        setShowShortcuts(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onAddTask, onToggleDarkMode, onSearchFocus])

  if (!showShortcuts) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Keyboard Shortcuts
          </h3>
          <button
            onClick={() => setShowShortcuts(false)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 dark:text-gray-300">Focus Search</span>
            <kbd className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded border">Ctrl+K</kbd>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 dark:text-gray-300">Add New Task</span>
            <kbd className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded border">Ctrl+N</kbd>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 dark:text-gray-300">Toggle Dark Mode</span>
            <kbd className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded border">Ctrl+D</kbd>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 dark:text-gray-300">Show Shortcuts</span>
            <kbd className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded border">?</kbd>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 dark:text-gray-300">Close Modal</span>
            <kbd className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded border">Esc</kbd>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Press <kbd className="px-1 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 rounded">?</kbd> anytime to see this help
          </p>
        </div>
      </div>
    </div>
  )
}

export default KeyboardShortcuts 