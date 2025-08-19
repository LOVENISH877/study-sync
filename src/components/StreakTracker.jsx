import { useState, useEffect } from 'react'

const StreakTracker = () => {
  const [streakData, setStreakData] = useState(() => {
    const saved = localStorage.getItem('streakData')
    return saved ? JSON.parse(saved) : {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      completionHistory: {}
    }
  })

  useEffect(() => {
    localStorage.setItem('streakData', JSON.stringify(streakData))
  }, [streakData])

  // Update streak when tasks are completed
  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const today = new Date().toDateString()
    const completedToday = tasks.filter(task => {
      if (!task.completed) return false
      const taskDate = new Date(task.createdAt).toDateString()
      return taskDate === today
    }).length

    if (completedToday > 0) {
      updateStreak(today)
    }
  }, [])

  const updateStreak = (date) => {
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString()

    setStreakData(prev => {
      const newData = { ...prev }
      
      // Mark today as completed
      newData.completionHistory[date] = true
      newData.lastCompletedDate = date

      // Check if this continues a streak
      if (date === today && prev.lastCompletedDate === yesterday) {
        newData.currentStreak = prev.currentStreak + 1
      } else if (date === today && prev.lastCompletedDate !== today) {
        newData.currentStreak = 1
      }

      // Update longest streak
      if (newData.currentStreak > prev.longestStreak) {
        newData.longestStreak = newData.currentStreak
      }

      return newData
    })
  }

  const getWeekData = () => {
    const week = []
    const today = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()
      week.push({
        date: dateString,
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        completed: streakData.completionHistory[dateString] || false
      })
    }
    return week
  }

  const getEmoji = (streak) => {
    if (streak === 0) return '😴'
    if (streak < 3) return '🔥'
    if (streak < 7) return '⚡'
    if (streak < 14) return '🚀'
    if (streak < 30) return '💎'
    return '👑'
  }

  const weekData = getWeekData()

  return (
    <div className="card group">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <span className="text-white text-xl">🔥</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold glow-text">
            Streak Tracker
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Keep the momentum going
          </p>
        </div>
      </div>

      {/* Current Streak Display */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4 floating">
          {getEmoji(streakData.currentStreak)}
        </div>
        <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600 mb-2">
          {streakData.currentStreak} days
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
          Current Streak
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50 hover:scale-105 transition-transform duration-300">
          <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-1">
            {streakData.longestStreak}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            Longest Streak
          </div>
        </div>
        <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border border-green-200/50 dark:border-green-700/50 hover:scale-105 transition-transform duration-300">
          <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-1">
            {Object.keys(streakData.completionHistory).length}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            Total Days
          </div>
        </div>
      </div>

      {/* Weekly Progress */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          This Week
        </h3>
        <div className="grid grid-cols-7 gap-3">
          {weekData.map((day, index) => (
            <div key={index} className="text-center group">
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-medium">
                {day.day}
              </div>
              <div
                className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 group-hover:scale-110 ${
                  day.completed
                    ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                    : 'bg-gray-200/50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 border-2 border-gray-300/50 dark:border-gray-600/50'
                }`}
              >
                {day.completed ? '✓' : '·'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Motivation Message */}
      <div className="text-center p-6 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-purple-200/50 dark:border-purple-700/50">
        <div className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
          {streakData.currentStreak === 0 && "🚀 Start your productivity journey today!"}
          {streakData.currentStreak === 1 && "🔥 Great start! Keep it going!"}
          {streakData.currentStreak > 1 && streakData.currentStreak < 7 && 
            `⚡ Amazing! You're on fire with ${streakData.currentStreak} days!`}
          {streakData.currentStreak >= 7 && 
            `👑 Incredible! You've maintained this for ${streakData.currentStreak} days!`}
        </div>
      </div>
    </div>
  )
}

export default StreakTracker 