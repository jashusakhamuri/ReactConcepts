import { useState, memo } from 'react';

const Child = memo(function Child({ onClick }) {
  console.log('[without useCallback] Child re-rendered — its onClick prop got a new identity');
  return <button className="btn" onClick={onClick}>Click me (child)</button>;
});

// PROBLEM: handleClick is a brand-new function every render. Child is
// wrapped in React.memo, but that only helps if props stay the SAME
// reference between renders — a new function every time defeats it
// completely.
export default function WithoutCallbackDemo() {
  const [count, setCount] = useState(0);
  const handleClick = () => { console.log('child button clicked'); }; // ❌ recreated every render

  return (
    <div>
      <button className="btn" onClick={() => setCount(c => c + 1)}>Re-render parent ({count})</button>
      <div className="child-box"><Child onClick={handleClick} /></div>
      <p className="code-note">Watch the console — Child re-renders every time you click "Re-render parent," even though React.memo is wrapping it.</p>
    </div>
  );
}
