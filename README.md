# StudySync - Productivity Dashboard

A modern, responsive React web application that serves as a comprehensive productivity dashboard. Built with React, Vite, and Tailwind CSS.

## Features

### 🎯 Task Management
- Add, edit, delete, and mark daily tasks as complete
- Real-time task completion tracking
- Keyboard-friendly navigation (Enter to add, Escape to cancel)
- Visual completion indicators with smooth animations

### 📝 Quick Notes
- Write and save personal notes or thoughts
- Edit existing notes inline
- Keyboard shortcuts (Ctrl+Enter to save)
- Timestamp tracking for all notes

### 🔥 Streak Tracker
- Track daily streaks of task completion
- Visual weekly progress calendar
- Motivational messages based on streak length
- Statistics for longest streak and total days

### 🃏 Interactive Reminder Cards
- Fancy flipping animations with 3D effects
- Category-based color coding (Health, Productivity, Learning, General)
- Shuffle functionality for randomized review
- Navigation controls (previous/next cards)
- Add custom reminders with front/back content

### 🌙 Dark Mode
- Toggle between light and dark themes
- Persistent theme preference
- Smooth transitions between modes

### 💾 Data Persistence
- All data stored in localStorage
- No backend required
- No authentication needed
- Data persists between browser sessions

## Technology Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **LocalStorage** - Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd StudySync
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Task Management
- Type a task in the input field and press Enter or click "Add"
- Click the checkbox to mark tasks as complete
- Click the edit icon to modify task text
- Click the delete icon to remove tasks

### Notes
- Use the textarea to write quick notes
- Press Ctrl+Enter for quick saving
- Click "Edit" on any note to modify it
- Notes are automatically timestamped

### Streak Tracking
- Complete tasks to build your daily streak
- View your current streak and longest streak
- Check the weekly calendar for completion history
- Get motivational messages based on your progress

### Reminder Cards
- Click on cards to flip them and see the back
- Use navigation arrows to browse through cards
- Click "Shuffle" to randomize the card order
- Add new reminders with custom categories
- Delete unwanted reminders

### Dark Mode
- Click the sun/moon icon in the header to toggle themes
- Your preference is automatically saved

## Keyboard Shortcuts

- **Enter** - Add new task
- **Ctrl+Enter** - Save note quickly
- **Escape** - Cancel editing
- **Click** - Flip reminder cards

## Responsive Design

The dashboard is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## Customization

### Adding New Categories
To add new reminder card categories, modify the `getCategoryColor` function in `ReminderCards.jsx`:

```javascript
const getCategoryColor = (category) => {
  switch (category) {
    case 'health': return 'from-green-500 to-emerald-600'
    case 'productivity': return 'from-blue-500 to-indigo-600'
    case 'learning': return 'from-purple-500 to-pink-600'
    case 'your-category': return 'from-orange-500 to-red-600'
    default: return 'from-gray-500 to-slate-600'
  }
}
```

### Modifying Animations
Custom animations can be added to `tailwind.config.js` in the `extend.animation` section.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
