import {useState} from 'react'
import PriorityBadge from './PriorityBadge'
import {getDaysLeft, getDueLabel, getDueStatus, formatDate} from '../utils/dateUtils'

// Renders a single todo as a "library due-date card": the main content on
// the left, and a perforated stub on the right showing the countdown -
// styled to look like the punch-card due-date slips from old library books.
const TodoItem = ({todo, onToggleComplete, onEdit, onDelete}) => {
  // Local-only state: is the notes section open for THIS card. This doesn't
  // need to live in the shared todos state, since no other component needs
  // to know whether this particular card is expanded.
  const [showNotes, setShowNotes] = useState(false)

  const daysLeft = getDaysLeft(todo.dueDate)
  const dueStatus = getDueStatus(daysLeft) // 'none' | 'overdue' | 'today' | 'soon' | 'upcoming'

  return (
    <li className={`todo-card ${todo.isCompleted ? 'todo-card-completed' : ''}`}>
      <div className="todo-main">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.isCompleted}
          onChange={() => onToggleComplete(todo.id)}
        />

        <div className="todo-content">
          <div className="todo-title-row">
            <p className="todo-title">{todo.title}</p>
            <PriorityBadge priority={todo.priority} />
          </div>

          {todo.dueDate && <p className="todo-due-date">Due {formatDate(todo.dueDate)}</p>}

          {todo.notes && (
            <button
              type="button"
              className="notes-toggle"
              onClick={() => setShowNotes(prevState => !prevState)}
            >
              {showNotes ? 'Hide notes' : 'Show notes'}
            </button>
          )}

          {showNotes && todo.notes && <p className="todo-notes">{todo.notes}</p>}

          <div className="todo-actions">
            <button type="button" className="link-button" onClick={() => onEdit(todo.id)}>
              Edit
            </button>
            <button
              type="button"
              className="link-button link-button-danger"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* The countdown stub - this is the signature visual for the app */}
      <div className={`todo-stub due-status-${dueStatus}`}>
        <p className="stub-days">{daysLeft === null ? '—' : Math.abs(daysLeft)}</p>
        <p className="stub-label">{getDueLabel(daysLeft)}</p>
      </div>
    </li>
  )
}

export default TodoItem