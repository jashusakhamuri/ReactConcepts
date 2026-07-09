import HookLayout from '../components/HookLayout.jsx';
import WithoutReducerDemo from '../demos/useReducer/WithoutReducer.jsx';
import WithReducerDemo from '../demos/useReducer/WithReducer.jsx';

const content = {
  number: 4,
  title: 'useReducer',
  signature: [
    { text: 'const [' }, { text: 'state', label: 'current state', color: 'var(--primary)' }, { text: ', ' },
    { text: 'dispatch', label: 'send an action', color: 'var(--pink)' }, { text: '] = useReducer(' },
    { text: 'reducer', label: '(state, action) => newState', color: 'var(--accent)' }, { text: ', ' },
    { text: 'initialState', label: '', color: 'var(--accent)' }, { text: ')' },
  ],
  tagline: "useState's bigger sibling — for when 'what changes' is better described as a named action than a direct value swap.",

  whatIsIt: "useReducer manages state through a reducer function you write yourself: a pure function that takes the current state and an action object, and returns the next state. Instead of components setting values directly, they call dispatch({ type: '...' }), and the reducer is the single place that decides what actually happens for each action type.",

  whyNeeded: "As state grows more than one dimension — several related fields that must update together, or a handful of different kinds of updates a component supports — spreading that logic across many separate useState calls and handlers gets error-prone: nothing stops two handlers from updating overlapping state inconsistently, and there's no single place to read 'here's everything that can happen to this state.' useReducer collects every possible transition into one function, so the rules for how state can change are centralized, testable in isolation (it's just a function — call it with inputs, check the output), and easy to extend by adding a new case.",

  problem: {
    text: "Model a shopping cart with useState alone and every operation — add, remove, clear — needs its own inline merge/update logic, written separately, with nothing enforcing consistency between them as the app grows.",
    code: `const [items, setItems] = useState([]);

function addItem(name) {
  setItems(prev => {
    const existing = prev.find(i => i.name === name);
    if (existing) {
      return prev.map(i =>
        i.name === name ? { ...i, qty: i.qty + 1 } : i
      );
    }
    return [...prev, { id: Date.now(), name, qty: 1 }];
  });
}

function removeItem(id) {
  setItems(prev => prev.filter(i => i.id !== id));
}
// ...and every new feature adds another
// separate, hand-written chunk of update logic`,
  },
  solution: {
    text: "All of that logic moves into one pure function. Components stop worrying about HOW state changes and just describe WHAT happened by dispatching an action.",
    code: `import { useReducer } from 'react';

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find(i => i.name === action.name);
      if (existing) {
        return state.map(i =>
          i.name === action.name ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { id: Date.now(), name: action.name, qty: 1 }];
    }
    case 'remove':
      return state.filter(i => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

const [cart, dispatch] = useReducer(cartReducer, []);
dispatch({ type: 'add', name: 'Apple' }); // that's it`,
  },

  internals: "useReducer stores its current state in the exact same kind of hook slot useState uses — in fact, useState is implemented internally in terms of a reducer that just replaces the old value with whatever was passed to the setter. The dispatch function returned by useReducer is stable across renders (its identity never changes, similar to a ref), which is why it's safe to pass down to deeply nested children or into a dependency array without memoizing it. Calling dispatch doesn't run the reducer immediately in some 'live' sense — it schedules a re-render in which React will call your reducer function with the current state and the action you dispatched, then use whatever it returns as the new state for that render, comparing it the same way it would compare a new useState value.",

  realWorld: [
    "Shopping carts, todo lists, or any collection with multiple kinds of operations (add/remove/update/clear).",
    "Multi-step forms or wizards where the 'next state' depends heavily on which step and which fields are involved.",
    "State machines: a video player's playing/paused/buffering/error states, or an upload's idle/uploading/success/error states.",
    "Any component whose state updates are complex enough that you'd want to unit-test the update logic on its own."
  ],
  whenNotToUse: [
    "A single, independent boolean or string — that's needless ceremony for something useState handles in one line.",
    "State with no real 'transitions' to speak of, just a value being replaced wholesale each time.",
    "When the reducer function would end up being a single case anyway — that's a sign useState is still the better fit."
  ],
  whenToUse: [
    "Multiple sub-values that always need to change together as one unit.",
    "A fixed, nameable set of things that can happen to this state (add/remove/reset/etc.).",
    "State transition logic complex enough to deserve its own name, its own tests, and its own file."
  ],

  comparison: {
    title: 'useReducer vs useState', color: 'var(--pink)', bg: 'var(--pink-dim)',
    body: "useState says 'here's the new value, use it.' useReducer says 'here's what happened — you (the reducer) work out the new value.' Start every piece of state with useState by default; move to useReducer only once the update logic itself has become the hard part to reason about."
  },

  interview: [
    { q: 'Why must the reducer function be pure?', a: "React may call your reducer more than once for the same update in some cases (e.g. under Strict Mode double-invoking, or when replaying updates), and it relies on being able to call it with the same inputs and get the same outputs. Side effects (API calls, random values, mutating the input state) inside a reducer would produce inconsistent, hard-to-debug behavior." },
    { q: 'Is dispatch synchronous — does state update immediately after calling it?', a: "No. Like setState, dispatch schedules a re-render; the reducer runs as part of that render, and reading the state variable immediately after calling dispatch in the same function still shows the previous value." },
    { q: "What's the difference between useReducer and Redux?", a: "They share the same core idea (state, action, pure reducer, dispatch) — useReducer is that pattern built into React for a single component's local state, with no middleware, no global store, and no dev-tools time-travel out of the box. Redux is a standalone library for app-wide state with those extras layered on top." },
    { q: 'Why is the default case in a reducer switch statement important?', a: "If an unrecognized action type comes through and there's no default returning the current state, the reducer can return undefined, silently wiping out the state entirely." },
  ],
  mistakes: [
    { bad: 'Mutating state directly inside the reducer, e.g. state.push(item); return state;.', fix: "Always return a new array/object: return [...state, item];. React (and the reducer pattern itself) depends on comparing old vs new by reference." },
    { bad: 'Putting side effects (API calls, console logging aside, timers) inside the reducer function.', fix: "Keep the reducer pure — trigger side effects from the component (e.g. inside an effect that runs after dispatch), not from inside the reducer itself." },
    { bad: 'Forgetting the default case in the switch statement.', fix: "Always include default: return state; so unknown or mistyped action types are a no-op instead of erasing the state." },
    { bad: 'Reaching for useReducer immediately for a single simple value "because it seems more professional."', fix: "Prefer useState until the state genuinely has multiple coordinated fields or non-trivial transition logic — useReducer for a boolean is just more code to read." },
  ],

  demoLabel: 'cart-reducer.jsx',
};

export default function UseReducerPage() {
  return <HookLayout content={content} WithoutDemo={WithoutReducerDemo} WithDemo={WithReducerDemo} />;
}
