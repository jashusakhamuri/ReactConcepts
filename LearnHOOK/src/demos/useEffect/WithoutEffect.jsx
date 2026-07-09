import { useState } from 'react';

// PROBLEM: starting a side effect (setInterval) directly inside the render
// body instead of inside useEffect. Every re-render runs this code again,
// so every re-render starts ANOTHER interval instead of reusing the old one
// — they pile up, and none of them ever get cleared.
let intervalsStarted = 0; // module-level, only so this demo can prove the point

export default function WithoutEffectDemo() {
  const [time, setTime] = useState(new Date());

  // capped at 6 purely so this demo doesn't actually melt your browser tab —
  // in real broken code there is no cap, and it runs away forever.
  if (intervalsStarted < 6) {
    intervalsStarted += 1;
    console.log(`[without useEffect] render #${intervalsStarted} — starting yet another interval (old ones were never cleared)`);
    setInterval(() => setTime(new Date()), 1000);
  }

  return (
    <div>
      <p className="stat">{time.toLocaleTimeString()}</p>
      <p className="code-note">Open the console — a brand new interval starts on almost every render instead of replacing the last one. (Capped at 6 here for safety.)</p>
    </div>
  );
}
