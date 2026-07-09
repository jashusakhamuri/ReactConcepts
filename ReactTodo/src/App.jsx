import DatePicker from './Components/DatePicker'
import TodoItem from './Components/TodoItem'
import useTodos from './hooks/useTodos'
import {PRIORITY_LEVELS} from './models/todoModel'
import './App.css'

function App() {
  const {
    visibleTodos,
    title,
    setTitle,
    notes,
    setNotes,
    dueDate,
    setDueDate,
    priority,
    setPriority,
    isEditing,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    addOrUpdateTodo,
    startEditingTodo,
    deleteTodo,
    toggleComplete,
    resetForm,
  } = useTodos()

  return (
    <div className="app-container">
      <div className="ledger-card">
        {/* Header, styled like a library catalog stamp */}
        <header className="app-header">
          <p className="app-eyebrow">Task Ledger</p>
          <h1 className="app-title">Keep every due date in check</h1>
        </header>

        {/* Add / edit form - same form serves both, isEditing decides which */}
        <form className="todo-form" onSubmit={addOrUpdateTodo}>
          <input
            className="text-input"
            placeholder="What needs doing?"
            value={title}
            onChange={event => setTitle(event.target.value)}
          />

          <textarea
            className="notes-input"
            placeholder="Add a note or description (optional)"
            value={notes}
            onChange={event => setNotes(event.target.value)}
          />

          <div className="form-row">
            <DatePicker id="due-date" label="Due date" value={dueDate} onChange={setDueDate} />

            <div className="priority-select">
              <label htmlFor="priority" className="date-picker-label">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={event => setPriority(event.target.value)}
              >
                {PRIORITY_LEVELS.map(level => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-button">
              {isEditing ? 'Update task' : 'Add task'}
            </button>
            {isEditing && (
              <button type="button" className="secondary-button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Status tabs + date filter */}
        <div className="filter-bar">
          <div className="status-tabs">
            {['all', 'active', 'completed'].map(option => (
              <button
                key={option}
                type="button"
                className={`status-tab ${statusFilter === option ? 'status-tab-active' : ''}`}
                onClick={() => setStatusFilter(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>

          <div className="date-filter">
            <DatePicker
              id="filter-date"
              label="Filter by due date"
              value={dateFilter}
              onChange={setDateFilter}
            />
            {dateFilter && (
              <button type="button" className="link-button" onClick={() => setDateFilter('')}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Todo list */}
        {visibleTodos.length === 0 ? (
          <p className="empty-state">No tasks here. Add one above to get started.</p>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleComplete={toggleComplete}
                onEdit={startEditingTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App