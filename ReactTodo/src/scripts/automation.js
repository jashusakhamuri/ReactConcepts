// automation.js
// Small helper that asks the browser for notification permission and
// pings the user about todos that are due today or already overdue.
// This gets called from the useTodos hook whenever the todos list changes.

// Tracks (in localStorage) which todo ids we've already sent a notification
// for, so the same reminder doesn't fire again on every re-render.
const NOTIFIED_KEY = 'reactTodoApp.notifiedIds'

const getNotifiedIds = () => {
  try {
    const stored = localStorage.getItem(NOTIFIED_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const markAsNotified = id => {
  const notifiedIds = getNotifiedIds()
  localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...notifiedIds, id]))
}

// dueTodos = array of { id, title, daysLeft } for todos that are due today or overdue.
// Call this whenever the todos list changes (see useTodos.js).
export const notifyDueTodos = dueTodos => {
  if (!('Notification' in window)) return // this browser doesn't support notifications

  if (Notification.permission === 'default') {
    // We haven't asked the user yet - ask now. We'll actually notify next
    // time this function runs, once permission has been granted.
    Notification.requestPermission()
    return
  }

  if (Notification.permission !== 'granted') return // user said no - respect that

  const notifiedIds = getNotifiedIds()

  dueTodos.forEach(todo => {
    if (notifiedIds.includes(todo.id)) return // already notified about this one

    const body =
      todo.daysLeft < 0 ? `"${todo.title}" is overdue` : `"${todo.title}" is due today`

    // eslint-disable-next-line no-new
    new Notification('Task Ledger', {body})
    markAsNotified(todo.id)
  })
}