import { createContext, useContext, useState } from 'react';

// SOLUTION: TopLayer and MiddleLayer pass nothing at all. DeepChild reads
// the value directly from the nearest Provider above it in the tree, no
// matter how many components sit in between.
const ThemeContext = createContext('light');

function DeepChild() {
  const theme = useContext(ThemeContext);
  console.log('[with useContext] DeepChild read theme directly from context:', theme);
  return <div className={`themed-box ${theme}`}>I read "theme" straight from context — nobody passed it to me.</div>;
}
function MiddleLayer() {
  return <div className="nested">Middle layer (passes nothing at all){' '}<DeepChild /></div>;
}
function TopLayer() {
  return <div className="nested">Top layer (passes nothing at all){' '}<MiddleLayer /></div>;
}

export default function WithContextDemo() {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={theme}>
      <button className="btn primary" onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
        Toggle theme ({theme})
      </button>
      <TopLayer />
    </ThemeContext.Provider>
  );
}
