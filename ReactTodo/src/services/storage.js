// storage.js
// Thin wrapper around localStorage, so the rest of the app never calls
// localStorage directly. If we ever swap where data is saved (e.g. to a
// real backend later), this is the only file that needs to change.

const STORAGE_KEY = 'reactTodoApp.todos'

// Reads the saved todos list back out of localStorage.
// Returns null if nothing was saved yet, or if the saved data is corrupted -
// callers should fall back to a default list in that case.
export const loadTodos = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Could not read todos from storage', error)
    return null
  }
}

// Saves the current todos list to localStorage as a JSON string
// (localStorage can only store strings, not real arrays/objects).
export const saveTodos = todos => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch (error) {
    console.error('Could not save todos to storage', error)
  }
}