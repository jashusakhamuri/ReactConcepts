// PROBLEM: `count` is a plain variable, not React state. Mutating it works
// fine in JavaScript terms, but React has no idea it changed, so nothing
// ever tells the component to re-render and show the new value.
export default function WithoutStateDemo() {
  let count = 0; // NOT tracked by React at all

  function increment() {
    count = count + 1;
    console.log('[without useState] count is now', count, '— but the screen will not update');
  }

  console.log('[without useState] component rendered, count =', count);

  return (
    <div>
      <button className="btn" onClick={increment}>Increment (broken)</button>
      <p className="stat">count on screen: <b>{count}</b></p>
      <p className="code-note">Click it a bunch of times, then check the console — the real number keeps climbing, the screen is stuck at 0.</p>
    </div>
  );
}
