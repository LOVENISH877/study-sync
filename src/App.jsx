import { useState, useEffect } from 'react'
import TaskManager from './components/TaskManager'
import NotesSection from './components/NotesSection'
import StreakTracker from './components/StreakTracker'
import ReminderCards from './components/ReminderCards'
import DarkModeToggle from './components/DarkModeToggle'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import DataExport from './components/DataExport'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })
  const [showDataExport, setShowDataExport] = useState(false)

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleSearchFocus = () => {
    // This will be implemented when we add global search
    console.log('Focus search')
  }

  const handleAddTask = () => {
    // This will be implemented when we add global task adding
    console.log('Add task')
  }

  return (
    <div className="min-h-screen transition-all duration-500 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse-glow"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-purple-400 rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse-glow" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-20 w-1 h-1 bg-emerald-400 rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
      </div>

      {/* Header */}
      <header className="glass-effect sticky top-0 z-50 backdrop-blur-xl border-b border-white/20 dark:border-gray-700/20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg ">⚡</span>
              </div>
              <h1 className="text-3xl font-bold text-white ">
                StudySync with me
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowDataExport(true)}
                className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
                title="Data Management"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}
                className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
                title="Keyboard Shortcuts (?)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </button>
              <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="animate-slide-in-left">
              <TaskManager />
            </div>
            <div className="animate-slide-in-left" style={{animationDelay: '0.4s'}}>
              <NotesSection />
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-12 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="animate-slide-in-right">
              <StreakTracker />
            </div>
            <div className="animate-slide-in-right" style={{animationDelay: '0.8s'}}>
              <ReminderCards />
            </div>
          </div>
        </div>
      </main>

      {/* Global Components */}
      <KeyboardShortcuts 
        onAddTask={handleAddTask}
        onToggleDarkMode={handleToggleDarkMode}
        onSearchFocus={handleSearchFocus}
      />
      <DataExport />
    </div>
  )
}

export default App
