import { useReducer } from 'react';

// SOLUTION: every rule for how the cart can change lives in ONE pure
// function. Given a state and an action, it always returns the same next
// state — easy to read top to bottom, easy to unit test on its own, easy to
// extend with a new action type without touching any component code.
function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find(i => i.name === action.name);
      if (existing) return state.map(i => (i.name === action.name ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { id: Date.now(), name: action.name, qty: 1 }];
    }
    case 'remove':
      return state.filter(i => i.id !== action.id);
    case 'clear':
      return [];
    default:
      // always handle the unknown case explicitly — never fall through silently
      console.warn('[with useReducer] unknown action type:', action.type);
      return state;
  }
}

export default function WithReducerDemo() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  function addItem(name) {
    console.log(`[with useReducer] dispatch({ type: 'add', name: '${name}' })`);
    dispatch({ type: 'add', name });
  }

  return (
    <div>
      <div className="row">
        <button className="btn primary" onClick={() => addItem('Apple')}>Add Apple</button>
        <button className="btn ghost" onClick={() => dispatch({ type: 'clear' })}>Clear</button>
      </div>
      {cart.map(i => (
        <div key={i.id} className="row" style={{ marginTop: 6 }}>
          <span>{i.name} × {i.qty}</span>
          <button className="btn ghost" onClick={() => dispatch({ type: 'remove', id: i.id })}>Remove</button>
        </div>
      ))}
      <p className="code-note">Every change goes through the same reducer — add a new case there and every caller benefits automatically.</p>
    </div>
  );
}
