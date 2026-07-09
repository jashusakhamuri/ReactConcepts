// todoStore.js
// Pure helper functions that operate on a todos array.
// These don't hold any state themselves (that's the useTodos hook's job) -
// they just take a list in and return a new list out. That makes them easy
// to read, reuse, and reason about on their own.

// Filters todos by status: 'all' | 'active' | 'completed'
export const filterByStatus = (todos, statusFilter) => {
  if (statusFilter === 'active') return todos.filter(todo => !todo.isCompleted)
  if (statusFilter === 'completed') return todos.filter(todo => todo.isCompleted)
  return todos // 'all' - no filtering
}

// Filters todos down to only the ones due on one specific date (yyyy-mm-dd string).
// Passing an empty string means "no date filter applied".
export const filterByDueDate = (todos, selectedDate) => {
  if (!selectedDate) return todos
  return todos.filter(todo => todo.dueDate === selectedDate)
}

// Sorts todos so the most urgent (earliest due date) show first.
// Todos with no due date are pushed to the end, since they have no urgency yet.
export const sortByDueDate = todos => {
  return [...todos].sort((a, b) => {
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return new Date(a.dueDate) - new Date(b.dueDate)
  })
}