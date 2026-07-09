import { useRef } from 'react';

// SOLUTION: `inputRef` gives real, direct DOM access — no querySelector
// needed. `clicksRef` holds a number that changes without ever causing a
// re-render, because writing to ref.current is invisible to React.
export default function WithRefDemo() {
  const inputRef = useRef(null);
  const clicksRef = useRef(0);

  function trackClick() {
    clicksRef.current += 1;
    console.log('[with useRef] clicksRef.current is now', clicksRef.current, '— and no re-render happened');
  }

  function focusInput() {
    inputRef.current.focus(); // direct, React-native DOM access
    console.log('[with useRef] focused via inputRef.current.focus()');
  }

  console.log('[with useRef] component rendered — this only logs once, unlike the broken version');

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Type…" />
      <div className="row">
        <button className="btn primary" onClick={trackClick}>Track click (no re-render)</button>
        <button className="btn primary" onClick={focusInput}>Focus input (via ref)</button>
      </div>
      <p className="code-note">Click "Track click" a bunch of times, then check the console — the count is real, but this component never re-rendered to get it.</p>
    </div>
  );
}
