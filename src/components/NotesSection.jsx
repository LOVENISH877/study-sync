import { useState, useEffect } from 'react'

const NotesSection = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })
  const [currentNote, setCurrentNote] = useState('')
  const [selectedNote, setSelectedNote] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const saveNote = () => {
    if (currentNote.trim()) {
      if (isEditing && selectedNote) {
        // Update existing note
        setNotes(notes.map(note => 
          note.id === selectedNote.id 
            ? { ...note, content: currentNote.trim(), updatedAt: new Date().toISOString() }
            : note
        ))
        setIsEditing(false)
        setSelectedNote(null)
      } else {
        // Create new note
        const newNote = {
          id: Date.now(),
          content: currentNote.trim(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        setNotes([newNote, ...notes])
      }
      setCurrentNote('')
    }
  }

  const editNote = (note) => {
    setSelectedNote(note)
    setCurrentNote(note.content)
    setIsEditing(true)
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
    if (selectedNote && selectedNote.id === id) {
      setSelectedNote(null)
      setIsEditing(false)
      setCurrentNote('')
    }
  }

  const cancelEdit = () => {
    setIsEditing(false)
    setSelectedNote(null)
    setCurrentNote('')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="card group">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <span className="text-white text-xl">📝</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold glow-text">
            Quick Notes
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Capture your thoughts instantly
          </p>
        </div>
      </div>

      {/* Note Editor */}
      <div className="mb-6">
        <textarea
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder={isEditing ? "Edit your note..." : "Write a quick note..."}
          className="input-field h-32 resize-none"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
              e.preventDefault()
              saveNote()
            }
          }}
        />
        <div className="flex gap-2 mt-3">
          <button
            onClick={saveNote}
            className="btn-primary"
            disabled={!currentNote.trim()}
          >
            {isEditing ? 'Update' : 'Save'}
          </button>
          {isEditing && (
            <button
              onClick={cancelEdit}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
        <div className="flex items-center justify-center space-x-2 mt-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md font-mono">Ctrl</span>
          <span>+</span>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md font-mono">Enter</span>
          <span>to save quickly</span>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Recent Notes ({notes.length})
        </h3>
        {notes.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No notes yet. Start writing above!
          </p>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                selectedNote?.id === note.id
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDate(note.updatedAt)}
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => editNote(note)}
                    className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    aria-label="Edit note"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    aria-label="Delete note"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
              <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                {note.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default NotesSection 