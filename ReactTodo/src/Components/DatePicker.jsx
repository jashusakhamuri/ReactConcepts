// A small wrapper around the native <input type="date">.
// Wrapping it means we reuse the same label + styling everywhere we need
// a date field (the add/edit form's due date, and the "filter by due date"
// control), without repeating markup in two places.
const DatePicker = ({label, value, onChange, id}) => {
  return (
    <div className="date-picker">
      {label && (
        <label className="date-picker-label" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        type="date"
        className="date-picker-input"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </div>
  )
}

export default DatePicker