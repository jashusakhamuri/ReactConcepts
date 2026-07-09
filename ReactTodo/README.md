# Task Ledger — Complete Project Guide

This README explains **everything** about how this app works — the folder
structure, how data moves through it, how `localStorage` persistence works
with `useEffect`, and the core React concepts behind every piece of code.
It's written so that even someone who has never seen this codebase before
can read it top to bottom and understand exactly what's happening and why.

---

## Table of contents

1. [What this app does](#1-what-this-app-does)
2. [Folder structure — what lives where, and why](#2-folder-structure--what-lives-where-and-why)
3. [Core React concepts used in this project](#3-core-react-concepts-used-in-this-project)
4. [The component tree (who talks to whom)](#4-the-component-tree-who-talks-to-whom)
5. [Data flow — the full picture](#5-data-flow--the-full-picture)
6. [Deep dive: localStorage + useEffect](#6-deep-dive-localstorage--useeffect)
7. [Deep dive: Add / Edit / Delete / Complete (CRUD)](#7-deep-dive-add--edit--delete--complete-crud)
8. [Deep dive: Filtering and sorting](#8-deep-dive-filtering-and-sorting)
9. [Deep dive: Due-date notifications](#9-deep-dive-due-date-notifications)
10. [Glossary — every React term used, in plain English](#10-glossary--every-react-term-used-in-plain-english)

---

## 1. What this app does

A todo list where each task has:
- a **title**
- optional **notes** (a longer description)
- an optional **due date**
- a **priority** (high / medium / low)
- a **completed** yes/no status

You can add, edit, delete, and mark tasks complete. You can filter the list
by status (all / active / completed) and by a specific due date. Tasks
persist across page reloads (saved in the browser's `localStorage`), and the
app can show a browser notification when a task is due today or overdue.

---

## 2. Folder structure — what lives where, and why

```
src/
├── main.jsx              # Entry point — boots React and mounts <App />
├── App.jsx                # Top-level component — layout only, no business logic
├── App.css                 # All visual styling
├── index.css                # Global reset + fonts
├── models/
│   └── todoModel.js          # Defines the SHAPE of a todo object
├── utils/
│   └── dateUtils.js           # Pure date math (no state, no side effects)
├── services/
│   └── storage.js              # The ONLY file that touches localStorage directly
├── store/
│   └── todoStore.js             # Pure filter/sort functions (no state)
├── scripts/
│   └── automation.js             # Browser notification logic
├── hooks/
│   └── useTodos.js                # ALL state + logic for the app lives here
└── Components/
    ├── DatePicker.jsx              # Reusable date input
    ├── PriorityBadge.jsx           # Colored priority stamp
    └── TodoItem.jsx                 # One todo card
```

**Why split it up this way instead of writing everything in one file?**

Each folder has exactly **one job**, which is a principle called
**separation of concerns**:

| Folder | Job | Does it hold state? |
|---|---|---|
| `models/` | Describes what a todo *looks like* (its fields) | No |
| `utils/` | Pure calculations (date math) | No |
| `services/` | Talks to the outside world (browser storage) | No |
| `store/` | Pure list operations (filter, sort) | No |
| `scripts/` | Talks to the outside world (notifications) | No |
| `hooks/` | Owns and manages state, coordinates everything above | **Yes** |
| `Components/` | Renders UI, receives data via props | No (except tiny local UI state like "is this note expanded") |

Notice: **only `hooks/useTodos.js` actually holds the todos data in memory.**
Everything else is either a pure function (same input always gives same
output, no memory of its own) or a component that just displays whatever
it's handed. This makes the app much easier to reason about — if something's
wrong with the *data*, you know to look in `useTodos.js`. If something's
wrong with *how it looks*, you look in `Components/` or `App.css`. If
something's wrong with *persistence*, you look in `services/storage.js`.

---

## 3. Core React concepts used in this project

If you're new to React, read this section before the deep dives below —
everything after this assumes you understand these five ideas.

### a) Components
A **component** is just a JavaScript function that returns some UI
(written in JSX, which looks like HTML but is actually JavaScript).
`App`, `TodoItem`, `DatePicker`, `PriorityBadge` are all components.
Components can contain other components — that's how the whole app is
built, like Lego bricks.

### b) Props
**Props** ("properties") are how a parent component passes data *down* to
a child component. They work exactly like function arguments.

```jsx
<TodoItem todo={someTodo} onDelete={deleteTodo} />
```

Here, `TodoItem` receives `todo` and `onDelete` as props. Inside
`TodoItem.jsx`, you access them as `props.todo` / `props.onDelete`, or
(as this project does) destructure them directly in the function signature:

```jsx
const TodoItem = ({todo, onToggleComplete, onEdit, onDelete}) => { ... }
```

**Props flow one direction only: parent → child.** A child can never
directly change a prop it received — instead, it calls a *function* that
was passed down as a prop (like `onDelete`), and lets the parent decide
what to do about it.

### c) State (`useState`)
**State** is data that a component remembers between renders, and that can
change over time. `useState` is the tool React gives you to create it:

```jsx
const [title, setTitle] = useState('')
```

- `title` — the current value (starts as `''`)
- `setTitle` — the *only* correct way to change it
- Whenever you call `setTitle(...)`, React re-runs the component function
  so the UI reflects the new value. This is called a **re-render**.

**Important rule used throughout this project: never mutate state directly.**
Always create a *new* array/object and pass that to the setter. For example,
adding a todo doesn't do `todos.push(newTodo)` — it does:

```jsx
setTodos(prevTodos => [...prevTodos, newTodo])
```

This spreads (`...`) all the existing todos into a **brand new array**,
then adds the new one at the end. React detects changes by comparing
references (is this the *same* array in memory, or a *different* one?) —
if you mutate the original array in place, React can't tell anything
changed, and the UI silently won't update correctly.

### d) Effects (`useEffect`)
`useState` handles data. `useEffect` handles **side effects** — anything
that reaches *outside* of React, like talking to `localStorage`, calling a
browser API, or fetching data from a server.

```jsx
useEffect(() => {
  // this code runs...
}, [todos]) // ...whenever anything in this array changes
```

This project uses `useEffect` twice, both in `useTodos.js` — covered in
full detail in [section 6](#6-deep-dive-localstorage--useeffect).

### e) Custom hooks
A **custom hook** is just a regular JavaScript function whose name starts
with `use`, that's allowed to call other hooks (`useState`, `useEffect`)
inside it. `useTodos.js` is a custom hook — it bundles up all the todo
state and logic into one reusable function that `App.jsx` calls once:

```jsx
const {visibleTodos, addOrUpdateTodo, deleteTodo, /* ...etc */} = useTodos()
```

**Why bother?** Without this, all of that state and all of those functions
would have to live directly inside `App.jsx`, making it huge and mixing
"what the page looks like" with "how the data works." Pulling it into a
hook keeps `App.jsx` almost entirely about layout.

---

## 4. The component tree (who talks to whom)

```
App.jsx
 │
 ├── calls useTodos()  ─────────────► hooks/useTodos.js (owns all state)
 │                                          │
 │                                          ├── models/todoModel.js   (creates new todo objects)
 │                                          ├── services/storage.js   (load/save to localStorage)
 │                                          ├── store/todoStore.js    (filter/sort helpers)
 │                                          ├── utils/dateUtils.js    (days-left math)
 │                                          └── scripts/automation.js (browser notifications)
 │
 ├── renders <DatePicker />   (for due date input AND the date filter)
 │
 └── renders <TodoItem /> for each visible todo
              │
              ├── renders <PriorityBadge />
              └── uses utils/dateUtils.js directly (to show "3 days left" etc.)
```

`App.jsx` never touches `localStorage`, never calculates dates, and never
filters arrays itself — it just asks `useTodos()` for the data it needs and
renders it. All the "thinking" happens in the hook and the pure helper files.

---

## 5. Data flow — the full picture

Here's what happens, step by step, from the moment you open the app to the
moment you close the tab:

1. **Page loads** → `main.jsx` runs → mounts `<App />` into the page.
2. **`App` renders** → calls `useTodos()`.
3. **Inside `useTodos()`**, `useState(() => loadTodos() || [])` runs its
   setup function *once* — it asks `services/storage.js` to read whatever
   was saved in `localStorage` last time, and uses that as the starting
   list (or an empty array if nothing was saved before).
4. **`App` renders the UI** using whatever `useTodos()` returned — the form,
   the filter buttons, and a `<TodoItem>` for each todo currently visible
   (`visibleTodos`, which is already filtered + sorted).
5. **User does something** — types in the form, clicks a checkbox, clicks
   Edit/Delete, clicks a filter tab. Every one of these calls a function
   that lives inside `useTodos()` (passed down as a prop, or called
   directly from `App.jsx`).
6. **That function calls a `useState` setter** (like `setTodos(...)`),
   *always* building a new array/object rather than mutating the old one.
7. **React re-renders** `App` (and everything inside it) with the new state.
8. **The `useEffect`s inside `useTodos()` notice `todos` changed** and run
   automatically: one saves the new list to `localStorage`, the other
   checks for due/overdue todos and fires a notification if needed.
9. **Repeat from step 5** for every future interaction.

The one-way flow to remember:
**state changes → React re-renders → effects react to the new state.**
You never manually tell the UI "go update now" — you just update the state
correctly, and React (plus your effects) handle the rest.

---

## 6. Deep dive: localStorage + useEffect

This is the part you specifically asked about, so here it is in full detail.

### What is `localStorage`?
It's built into every browser — a simple key/value storage that
**persists even after you close the tab or restart the browser**, tied to
that specific website. It can only store **strings** (not real objects or
arrays), which is why we convert data to and from JSON text.

### The three functions involved

**`services/storage.js`** — the only file allowed to call `localStorage`:

```js
const STORAGE_KEY = 'reactTodoApp.todos'

export const loadTodos = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Could not read todos from storage', error)
    return null
  }
}

export const saveTodos = todos => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch (error) {
    console.error('Could not save todos to storage', error)
  }
}
```

- `localStorage.getItem(STORAGE_KEY)` — reads whatever string is currently
  saved under the key `'reactTodoApp.todos'`. Returns `null` if nothing's
  been saved yet (e.g. someone's very first visit).
- `JSON.parse(stored)` — converts that saved *string* back into a real
  JavaScript array of todo objects, so the rest of the app can use it
  normally.
- `JSON.stringify(todos)` — the reverse: turns the real array of objects
  into a string, because that's the only format `localStorage` accepts.
- Both are wrapped in `try/catch` — if `localStorage` is disabled, full, or
  the saved data got corrupted somehow, the app won't crash; it just logs
  the error and moves on safely.

### How `useTodos.js` uses these — READING (on load)

```js
const [todos, setTodos] = useState(() => loadTodos() || [])
```

This is a **lazy initializer**. The key detail: `() => loadTodos() || []`
is a *function*, not a direct value. React only calls this function **once**
— the very first time the component mounts — and uses whatever it returns
as the starting value of `todos`. On every future re-render, React ignores
this function entirely and just keeps using the current state.

Why not just write `useState(loadTodos() || [])` instead? Because that
would call `loadTodos()` (and therefore hit `localStorage`) on *every
single render*, even though the result is only ever needed once. Wrapping
it in a function tells React "only bother running this the first time."

`loadTodos() || []` reads: "use whatever `loadTodos()` returns, unless it's
`null`/falsy, in which case use an empty array instead." This handles the
first-ever visit, when there's nothing saved yet.

### How `useTodos.js` uses these — WRITING (on every change)

```js
useEffect(() => {
  saveTodos(todos)
}, [todos])
```

Breaking this down:

- The function `() => { saveTodos(todos) }` is the **effect** — the actual
  code that runs.
- `[todos]` is the **dependency array**. It tells React: "only re-run this
  effect when `todos` is a *different* value than it was on the last
  render." (Remember from section 3c — "different" means a different array
  *reference*, which is exactly what happens every time `setTodos(...)` is
  called anywhere in the app, because we always build new arrays instead
  of mutating.)

**When does this actually run?**
- Once right after the very first render (every `useEffect` runs at least
  once after mount, regardless of its dependency array).
- Then again, automatically, every single time `todos` changes — i.e.
  after every add, edit, delete, or complete-toggle, because each of those
  calls `setTodos` with a new array.

You never call `saveTodos()` manually inside `addOrUpdateTodo`,
`deleteTodo`, `toggleComplete`, etc. — this **one** `useEffect` is the
single place that keeps `localStorage` in sync, no matter which function
caused the change. That's the entire point of using `useEffect` here
instead of sprinkling `saveTodos()` calls everywhere: one source of truth
for "when state changes, persist it," instead of remembering to do it
manually in five different places (and risking forgetting one).

### Putting it together — the full loop

```
┌─────────────────────────────────────────────────────────────┐
│  App loads                                                    │
│  useState(() => loadTodos() || [])  ──►  reads localStorage    │
│  todos = [ ...whatever was saved, or [] if nothing was ]        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
              User adds/edits/deletes/toggles a todo
                              │
                              ▼
              setTodos(prevTodos => /* new array */)
                              │
                              ▼
                    React re-renders the app
                              │
                              ▼
        useEffect sees `todos` changed → runs saveTodos(todos)
                              │
                              ▼
              localStorage now has the latest data saved
                              │
                              ▼
        (page reload happens at any point) → back to step 1,
        loadTodos() now returns what was just saved
```

---

## 7. Deep dive: Add / Edit / Delete / Complete (CRUD)

All four operations live inside `hooks/useTodos.js`, and all four follow
the same immutable-update pattern from section 3c.

### Add
```js
const newTodo = createTodo({title, notes, dueDate, priority})
setTodos(prevTodos => [...prevTodos, newTodo])
```
`createTodo` (from `models/todoModel.js`) builds a full todo object with a
fresh `id` (via `uuid`). The spread `[...prevTodos, newTodo]` creates a
new array containing every old todo plus the new one at the end.

### Edit (update in place)
```js
setTodos(prevTodos =>
  prevTodos.map(todo =>
    todo.id === editTodoId ? {...todo, title, notes, dueDate, priority} : todo,
  ),
)
```
`.map()` walks every todo and returns a new array of the same length.
For the one matching `editTodoId`, it returns a **new object**
(`{...todo, ...}`) with the updated fields — everything not explicitly
overwritten (like `id`, `isCompleted`, `createdAt`) is carried over
unchanged. Every other todo is returned exactly as-is (same reference —
no unnecessary new objects for items that didn't change).

### Delete
```js
setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
```
`.filter()` builds a new array containing every todo *except* the one
being deleted.

### Toggle complete
```js
setTodos(prevTodos =>
  prevTodos.map(todo => (todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo)),
)
```
Same `.map()` pattern as Edit — flips just the `isCompleted` field on the
matching todo, via a new object.

### Why "Edit" doesn't delete-and-recreate
An earlier, simpler approach might be tempting: remove the todo, let the
user re-submit it as if new. That's wrong here because re-creating would
generate a **brand new `id`** (via `uuid`) — silently breaking anything
that depended on the original id, and losing the true "this is the same
task, just changed" meaning. Tracking `editTodoId` and updating in place
keeps the identity of the todo stable across edits.

---

## 8. Deep dive: Filtering and sorting

`store/todoStore.js` holds three **pure functions** — meaning they never
change any state, they just take data in and return new data out:

```js
filterByStatus(todos, statusFilter)   // 'all' | 'active' | 'completed'
filterByDueDate(todos, selectedDate)   // yyyy-mm-dd string, or '' for no filter
sortByDueDate(todos)                    // earliest due date first, no-date items last
```

Inside `useTodos.js`, these are chained together every render:

```js
const visibleTodos = sortByDueDate(
  filterByDueDate(filterByStatus(todos, statusFilter), dateFilter),
)
```

Read this inside-out: start with the full `todos` list → filter by status
→ filter by due date → sort what's left. This is **recalculated on every
render**, not stored as its own state — because it's entirely derived from
`todos`, `statusFilter`, and `dateFilter`, which are already tracked in
state. Storing it *again* separately would mean two sources of truth that
could drift out of sync; deriving it fresh each time guarantees it's always
correct.

---

## 9. Deep dive: Due-date notifications

`scripts/automation.js` wraps the browser's built-in `Notification` API.

Inside `useTodos.js`, a second `useEffect` also watches `todos`:

```js
useEffect(() => {
  const dueTodos = todos
    .filter(todo => !todo.isCompleted)
    .map(todo => ({...todo, daysLeft: getDaysLeft(todo.dueDate)}))
    .filter(todo => todo.daysLeft !== null && todo.daysLeft <= 0)

  if (dueTodos.length > 0) {
    notifyDueTodos(dueTodos)
  }
}, [todos])
```

Step by step:
1. Ignore completed todos (no need to notify about finished tasks).
2. Calculate `daysLeft` for each remaining todo using `dateUtils.js`.
3. Keep only the ones with `daysLeft <= 0` — meaning due today (`0`) or
   overdue (negative).
4. If there are any, hand them to `notifyDueTodos()`.

Inside `automation.js`:
- On the **first** time, `Notification.permission` is `'default'` (never
  asked), so it calls `Notification.requestPermission()` and stops —
  it can't show a notification until the user responds to that browser
  prompt.
- Once granted, it loops through the due todos and shows a real OS-level
  notification for each one — **but only once per todo**. It keeps a list
  of already-notified ids in `localStorage` (under a separate key,
  `'reactTodoApp.notifiedIds'`) so the same reminder doesn't fire again on
  every re-render or page reload.

This effect runs on the same trigger as the save-to-storage effect
(`[todos]`) — both `useEffect`s independently react to `todos` changing,
which is completely normal; a component can have as many separate
`useEffect`s as it needs, each watching its own dependencies.

---

## 10. Glossary — every React term used, in plain English

| Term | Plain-English meaning |
|---|---|
| **Component** | A function that returns UI. Building block of the app. |
| **JSX** | HTML-like syntax you write inside a component's return statement; it's actually JavaScript under the hood. |
| **Props** | Data passed from a parent component down to a child. One-way only. |
| **State** | Data a component remembers, that can change and causes a re-render when it does. Created with `useState`. |
| **`useState`** | The hook that creates a piece of state and a function to update it. |
| **Setter function** | The second value returned by `useState` (e.g. `setTodos`) — the only correct way to change that state. |
| **Functional updater** | Calling a setter with a function, e.g. `setTodos(prev => ...)`, so you're always working from the guaranteed-latest state, never a stale value. |
| **Re-render** | React re-running a component function to reflect new state/props, and updating the actual page to match. |
| **Immutability** | Never changing existing data in place — always building a new array/object instead. React relies on this to detect changes correctly. |
| **Reference equality** | How React checks "did this change?" — by checking if it's a *different object/array in memory*, not by deeply comparing values. |
| **`useEffect`** | The hook for running code that reaches outside React (storage, browser APIs, timers) in response to state changing. |
| **Dependency array** | The `[...]` at the end of `useEffect` — tells React which values to watch before re-running the effect. |
| **Side effect** | Anything that affects the world outside the component itself — saving to storage, showing a notification, etc. |
| **Custom hook** | A reusable function (name starts with `use`) that bundles up related state + logic, built out of other hooks. |
| **Lazy initializer** | Passing a *function* to `useState` so its setup logic only runs once, on first mount, instead of every render. |
| **Controlled input** | A form input whose value is driven by React state (`value={title}` + `onChange`), rather than the browser managing it independently. |
| **Lifting state up** | Placing shared state in the closest common ancestor of every component that needs to read or change it. |
| **Pure function** | A function that always returns the same output for the same input, and doesn't change anything outside itself (e.g. everything in `todoStore.js` and `dateUtils.js`). |
| **Derived value** | Data calculated fresh from existing state on every render (like `visibleTodos`), rather than stored as its own separate state. |