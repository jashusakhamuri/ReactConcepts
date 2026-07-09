import { useState } from 'react';

// PROBLEM: `theme` has to be passed as a prop through every layer, even
// though TopLayer and MiddleLayer never actually use it — they only exist
// to forward it down to DeepChild, which is the only component that cares.
function DeepChild({ theme }) {
  console.log('[without useContext] DeepChild received theme as a prop:', theme);
  return <div className={`themed-box ${theme}`}>I only got "theme" because two components forwarded it without using it.</div>;
}
function MiddleLayer({ theme }) {
  console.log('[without useContext] MiddleLayer forwards theme — never touches it');
  return <div className="nested">Middle layer (forwarding, not using){' '}<DeepChild theme={theme} /></div>;
}
function TopLayer({ theme }) {
  return <div className="nested">Top layer (forwarding, not using){' '}<MiddleLayer theme={theme} /></div>;
}

export default function WithoutContextDemo() {
  const [theme, setTheme] = useState('light');
  return (
    <div>
      <button className="btn" onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
        Toggle theme ({theme})
      </button>
      <TopLayer theme={theme} />
    </div>
  );
}
