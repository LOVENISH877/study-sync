import { useState, useEffect } from 'react'

const ReminderCards = () => {
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('reminders')
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        front: "Remember to take breaks",
        back: "Every 25 minutes, take a 5-minute break to stay fresh and focused.",
        category: "health",
        noteType: "short"
      },
      {
        id: 2,
        front: "Drink water",
        back: "Stay hydrated! Aim for 8 glasses of water throughout the day.",
        category: "health",
        noteType: "short"
      },
      {
        id: 3,
        front: "Review your goals",
        back: "Take a moment to reflect on your daily progress and adjust if needed.",
        category: "productivity",
        noteType: "short"
      },
      {
        id: 4,
        front: "Binary Search Algorithm",
        back: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1; // Not found
}

// Time Complexity: O(log n)
// Space Complexity: O(1)`,
        category: "learning",
        noteType: "long"
      }
    ]
  })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [newReminder, setNewReminder] = useState({ front: '', back: '', category: 'general', noteType: 'short' })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders))
  }, [reminders])

  const shuffleCards = () => {
    const shuffled = [...reminders].sort(() => Math.random() - 0.5)
    setReminders(shuffled)
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  const nextCard = () => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % reminders.length)
    }, 150)
  }

  const prevCard = () => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + reminders.length) % reminders.length)
    }, 150)
  }

  const flipCard = () => {
    setIsFlipped(!isFlipped)
  }

  const addReminder = (e) => {
    e.preventDefault()
    console.log('Adding reminder:', newReminder)
    if (newReminder.front.trim() && newReminder.back.trim()) {
      const reminder = {
        id: Date.now(),
        front: newReminder.front.trim(),
        back: newReminder.back.trim(),
        category: newReminder.category,
        noteType: newReminder.noteType
      }
      console.log('Created reminder:', reminder)
      setReminders([...reminders, reminder])
      setNewReminder({ front: '', back: '', category: 'general', noteType: 'short' })
      setShowForm(false)
    } else {
      console.log('Form validation failed:', { front: newReminder.front.trim(), back: newReminder.back.trim() })
    }
  }

  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id))
    if (currentIndex >= reminders.length - 1) {
      setCurrentIndex(Math.max(0, reminders.length - 2))
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'health': return 'from-green-500 to-emerald-600'
      case 'productivity': return 'from-blue-500 to-indigo-600'
      case 'learning': return 'from-purple-500 to-pink-600'
      default: return 'from-gray-500 to-slate-600'
    }
  }

  if (reminders.length === 0) {
    return (
      <div className="card animate-fade-in">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Reminder Cards
        </h2>
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No reminders yet. Add your first reminder!
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            Add Reminder
          </button>
        </div>
      </div>
    )
  }

  const currentReminder = reminders[currentIndex]

  return (
    <div className="card group">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <span className="text-white text-xl">🎴</span>
            
          </div>
          <div>
            <h2 className="text-2xl font-bold glow-text">
              Reminder Cards
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Interactive learning experience
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={shuffleCards}
            className="btn-secondary text-sm group"
            title="Shuffle cards"
          >
            <span className="group-hover:rotate-180 transition-transform duration-500">🔀</span>
            <span className="ml-2">Shuffle</span>
          </button>
          <button
            onClick={() => {
              console.log('Opening form, current showForm:', showForm)
              setShowForm(true)
            }}
            className="btn-primary text-sm group"
          >
            <span className="group-hover:scale-110 transition-transform duration-200">✨</span>
            <span className="ml-2">Add</span>
          </button>
        </div>
      </div>

      {/* Card Counter */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-gray-800/50 rounded-full backdrop-blur-sm border border-white/20 dark:border-gray-700/20">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {currentIndex + 1}
          </span>
          <span className="text-gray-400">/</span>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {reminders.length}
          </span>
        </div>
      </div>

      {/* Flashcard */}
      <div className="mb-6">
        <div
          className={`flashcard ${isFlipped ? 'flipped' : ''}`}
          onClick={flipCard}
          style={{ cursor: 'pointer' }}
        >
          <div className="flashcard-inner">
            <div className={`flashcard-front bg-gradient-to-br ${getCategoryColor(currentReminder.category)}`}>
              <div className="text-center">
                <div className="text-sm opacity-75 mb-2 uppercase tracking-wide">
                  {currentReminder.category}
                </div>
                <div className="text-xl font-semibold">
                  {currentReminder.front}
                </div>
                <div className="text-sm opacity-75 mt-4">
                  Click to flip
                </div>
              </div>
            </div>
            <div className={`flashcard-back bg-gradient-to-br ${getCategoryColor(currentReminder.category)}`}>
              <div className="text-center w-full h-full flex flex-col justify-center">
                <div className="text-sm opacity-75 mb-2 uppercase tracking-wide">
                  {currentReminder.category}
                </div>
                <div className={`${currentReminder.noteType === 'long' ? 'text-sm leading-relaxed overflow-y-auto max-h-48' : 'text-lg'} whitespace-pre-wrap`}>
                  {currentReminder.back}
                </div>
                <div className="text-sm opacity-75 mt-4">
                  Click to flip back
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-center items-center gap-6 mb-8">
        <button
          onClick={prevCard}
          className="p-3 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          disabled={reminders.length <= 1}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
        
        <button
          onClick={flipCard}
          className="btn-primary group"
        >
          <span className="group-hover:rotate-180 transition-transform duration-500">🔄</span>
          <span className="ml-2">{isFlipped ? 'Show Front' : 'Show Back'}</span>
        </button>
        
        <button
          onClick={nextCard}
          className="p-3 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          disabled={reminders.length <= 1}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Delete Button */}
      <div className="text-center">
        <button
          onClick={() => deleteReminder(currentReminder.id)}
          className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-sm transition-colors"
        >
          Delete this reminder
        </button>
      </div>

      {/* Add Reminder Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add New Reminder
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <form onSubmit={addReminder} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Front (Question/Prompt)
                </label>
                <input
                  type="text"
                  value={newReminder.front}
                  onChange={(e) => setNewReminder({...newReminder, front: e.target.value})}
                  className="input-field"
                  placeholder="Enter the front of the card..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Back (Answer/Reminder)
                </label>
                <textarea
                  value={newReminder.back}
                  onChange={(e) => setNewReminder({...newReminder, back: e.target.value})}
                  className="input-field h-20 resize-none"
                  placeholder="Enter the back of the card..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={newReminder.category}
                  onChange={(e) => setNewReminder({...newReminder, category: e.target.value})}
                  className="input-field"
                >
                  <option value="general">General</option>
                  <option value="health">Health</option>
                  <option value="productivity">Productivity</option>
                  <option value="learning">Learning</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Note Type
                </label>
                <select
                  value={newReminder.noteType}
                  onChange={(e) => setNewReminder({...newReminder, noteType: e.target.value})}
                  className="input-field"
                >
                  <option value="short">Short Note (Quick reminders)</option>
                  <option value="long">Long Note (Code, algorithms, detailed content)</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">
                  Add Reminder
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReminderCards 