import { useState, useCallback, memo } from 'react';

const Child = memo(function Child({ onClick }) {
  console.log('[with useCallback] Child rendered (should only happen once)');
  return <button className="btn primary" onClick={onClick}>Click me (child)</button>;
});

// SOLUTION: useCallback keeps handleClick's identity stable across renders
// (empty deps = never changes after the first render). Now React.memo can
// correctly see "this prop didn't change" and skip re-rendering Child.
export default function WithCallbackDemo() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => { console.log('child button clicked'); }, []); // ✅ stable reference

  return (
    <div>
      <button className="btn primary" onClick={() => setCount(c => c + 1)}>Re-render parent ({count})</button>
      <div className="child-box"><Child onClick={handleClick} /></div>
      <p className="code-note">Now click "Re-render parent" a few times — after the first render, Child never logs again.</p>
    </div>
  );
}
