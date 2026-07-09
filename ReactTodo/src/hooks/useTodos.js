import {useState, useEffect} from 'react'
import {createTodo} from '../models/todoModel'
import {loadTodos, saveTodos} from '../services/storage'
import {filterByStatus, filterByDueDate, sortByDueDate} from '../store/todoStore'
import {getDaysLeft} from '../utils/dateUtils'
import {notifyDueTodos} from '../scripts/automation'

// This hook holds ALL the todo-related state and logic for the app.
// App.jsx just calls useTodos() and gets back everything it needs to render -
// that keeps App.jsx focused on layout/JSX instead of business logic,
// the same way we split the contacts app's logic out earlier, just as a
// custom hook this time instead of living directly inside App.jsx.
const useTodos = () => {
  // Lazy initializer: reads from localStorage once, on first render only.
  const [todos, setTodos] = useState(() => loadTodos() || [])

  // Form state, shared between "add" mode and "edit" mode
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('medium')

  // null = add mode. A todo id = we're editing that specific todo.
  const [editTodoId, setEditTodoId] = useState(null)

  // Filters for the list view
  const [statusFilter, setStatusFilter] = useState('all') // 'all' | 'active' | 'completed'
  const [dateFilter, setDateFilter] = useState('') // yyyy-mm-dd string, '' = no filter

  // Whenever todos change (add/edit/delete/toggle), save the new list to localStorage.
  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  // Whenever todos change, check if any are due today or overdue, and notify.
  useEffect(() => {
    const dueTodos = todos
      .filter(todo => !todo.isCompleted)
      .map(todo => ({...todo, daysLeft: getDaysLeft(todo.dueDate)}))
      .filter(todo => todo.daysLeft !== null && todo.daysLeft <= 0)

    if (dueTodos.length > 0) {
      notifyDueTodos(dueTodos)
    }
  }, [todos])

  const resetForm = () => {
    setTitle('')
    setNotes('')
    setDueDate('')
    setPriority('medium')
    setEditTodoId(null)
  }

  const addOrUpdateTodo = event => {
    event.preventDefault() // always stop the native form submit first, before any validation

    if (title.trim() === '') {
      window.alert('Please enter a title for the task')
      return
    }

    if (editTodoId === null) {
      // Add mode - create a brand new todo object
      const newTodo = createTodo({title, notes, dueDate, priority})
      setTodos(prevTodos => [...prevTodos, newTodo])
    } else {
      // Edit mode - update only the matching todo, keep everything else the same
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === editTodoId ? {...todo, title, notes, dueDate, priority} : todo,
        ),
      )
    }

    resetForm()
  }

  const startEditingTodo = id => {
    const todoToEdit = todos.find(todo => todo.id === id)
    if (!todoToEdit) return

    setTitle(todoToEdit.title)
    setNotes(todoToEdit.notes)
    setDueDate(todoToEdit.dueDate || '')
    setPriority(todoToEdit.priority)
    setEditTodoId(id)
  }

  const deleteTodo = id => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
    if (editTodoId === id) resetForm() // don't leave the form pointed at a deleted todo
  }

  const toggleComplete = id => {
    setTodos(prevTodos =>
      prevTodos.map(todo => (todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo)),
    )
  }

  // Apply status + date filters, then sort so the most urgent todos show first.
  // Recalculated fresh on every render, from whatever the current state is.
  const visibleTodos = sortByDueDate(
    filterByDueDate(filterByStatus(todos, statusFilter), dateFilter),
  )

  return {
    visibleTodos,
    title,
    setTitle,
    notes,
    setNotes,
    dueDate,
    setDueDate,
    priority,
    setPriority,
    isEditing: editTodoId !== null,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    addOrUpdateTodo,
    startEditingTodo,
    deleteTodo,
    toggleComplete,
    resetForm,
  }
}

export default useTodos