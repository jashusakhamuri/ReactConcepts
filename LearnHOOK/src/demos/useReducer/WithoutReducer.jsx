import { useState } from 'react';

// PROBLEM: modeling a cart with useState alone. Every action needs its own
// bespoke update logic, written inline, in a different handler. Nothing
// forces these handlers to stay consistent with each other as more actions
// get added later — the "rules" for how state can change live nowhere.
export default function WithoutReducerDemo() {
  const [items, setItems] = useState([]);

  function addItem(name) {
    setItems(prev => {
      const existing = prev.find(i => i.name === name);
      if (existing) return prev.map(i => (i.name === name ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id: Date.now(), name, qty: 1 }];
    });
    console.log('[without useReducer] addItem ran its own copy of the merge-or-add logic');
  }

  function removeItem(id) {
    setItems(prev => prev.filter(i => i.id !== id));
    console.log('[without useReducer] removeItem — a separate, unrelated piece of logic');
  }

  function clearCart() {
    setItems([]);
    console.log('[without useReducer] clearCart — a third separate piece of logic');
  }

  return (
    <div>
      <div className="row">
        <button className="btn" onClick={() => addItem('Apple')}>Add Apple</button>
        <button className="btn ghost" onClick={clearCart}>Clear</button>
      </div>
      {items.map(i => (
        <div key={i.id} className="row" style={{ marginTop: 6 }}>
          <span>{i.name} × {i.qty}</span>
          <button className="btn ghost" onClick={() => removeItem(i.id)}>Remove</button>
        </div>
      ))}
      <p className="code-note">Three handlers, three separate copies of "how state is allowed to change."</p>
    </div>
  );
}
