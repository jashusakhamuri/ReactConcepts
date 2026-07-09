// Small colored "stamp" showing a todo's priority level.
// Keeping the priority -> label mapping in one place (here) means the
// colors defined in App.css only ever need to match this one component.
const PriorityBadge = ({priority}) => {
  const labels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  }

  return (
    <span className={`priority-badge priority-${priority}`}>
      {labels[priority] || 'Medium'}
    </span>
  )
}

export default PriorityBadge