import { useState } from 'react';

// SOLUTION: useState gives React a value it knows how to watch. Calling
// setCount doesn't just change a variable — it tells React "re-render this
// component, and use this new value when you do."
export default function WithStateDemo() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(prevCount => {
      const next = prevCount + 1;
      console.log('[with useState] setCount called — next value will be', next);
      return next; // functional update: always correct even with rapid clicks
    });
  }

  console.log('[with useState] component rendered, count =', count);

  return (
    <div>
      <button className="btn primary" onClick={increment}>Increment (fixed)</button>
      <p className="stat">count on screen: <b>{count}</b></p>
      <p className="code-note">Same idea, but this time the screen actually keeps up.</p>
    </div>
  );
}
