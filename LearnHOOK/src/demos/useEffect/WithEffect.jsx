import { useState, useEffect } from 'react';

// SOLUTION: the side effect lives inside useEffect, with an empty dependency
// array so it runs exactly once after the first render. The function it
// returns is the CLEANUP — React calls it before the effect ever runs again,
// and one final time when the component unmounts. That's what actually
// prevents the pile-up from the broken version.
export default function WithEffectDemo() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    console.log('[with useEffect] effect ran — starting exactly ONE interval');
    const id = setInterval(() => setTime(new Date()), 1000);

    return () => {
      console.log('[with useEffect] cleanup ran — clearing the interval');
      clearInterval(id);
    };
  }, []); // empty deps: set up once on mount, tear down once on unmount

  return (
    <div>
      <p className="stat">{time.toLocaleTimeString()}</p>
      <p className="code-note">Check the console — "effect ran" only logs once, no matter how long this ticks.</p>
    </div>
  );
}
