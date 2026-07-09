// dateUtils.js
// Small set of helper functions for working with due dates.
// Keeping these here (instead of scattering date math across components)
// means every part of the app calculates "days left" the exact same way.

// Returns how many whole days are left until dueDate.
// Negative number = overdue by that many days. 0 = due today.
// Returns null if there's no due date set.
export const getDaysLeft = dueDate => {
  if (!dueDate) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0) // ignore time of day, compare dates only

  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)

  const msPerDay = 1000 * 60 * 60 * 24
  const diffInDays = Math.round((due - today) / msPerDay)

  return diffInDays
}

// Turns the days-left number into a status word we can use for styling
// and for deciding when to send a notification.
export const getDueStatus = daysLeft => {
  if (daysLeft === null) return 'none'
  if (daysLeft < 0) return 'overdue'
  if (daysLeft === 0) return 'today'
  if (daysLeft <= 2) return 'soon'
  return 'upcoming'
}

// Friendly label for the todo card, e.g. "2 days left", "Due today", "3 days overdue"
export const getDueLabel = daysLeft => {
  if (daysLeft === null) return 'No due date'
  if (daysLeft === 0) return 'Due today'
  if (daysLeft < 0) {
    const overdueBy = Math.abs(daysLeft)
    return `${overdueBy} day${overdueBy === 1 ? '' : 's'} overdue`
  }
  return `${daysLeft} day${daysLeft === 1 ? '' : 's'} left`
}

// Formats a yyyy-mm-dd date string into something more readable, e.g. "12 Jul 2026"
export const formatDate = dateString => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}