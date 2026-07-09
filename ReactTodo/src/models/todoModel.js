import {v4 as uuidv4} from 'uuid'

// The three priority levels a todo can have.
// Keeping this list in one place means the form dropdown, the priority
// badge colors, and any future sorting logic all read from the same source
// instead of each file hardcoding its own copy of 'high'/'medium'/'low'.
export const PRIORITY_LEVELS = ['high', 'medium', 'low']

// Factory function - builds a brand new todo object with a consistent shape.
// Using one function for this (instead of writing the object literal in
// multiple places) means every todo always has every field, even as the
// app grows new features later.
export const createTodo = ({title, notes, dueDate, priority}) => ({
  id: uuidv4(),
  title,
  notes: notes || '', // optional description / notes for the todo
  dueDate: dueDate || null, // yyyy-mm-dd string from the date input, or null if not set
  priority: priority || 'medium',
  isCompleted: false,
  createdAt: new Date().toISOString(),
})