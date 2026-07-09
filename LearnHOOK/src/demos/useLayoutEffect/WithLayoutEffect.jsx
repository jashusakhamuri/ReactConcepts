import { useState, useRef, useLayoutEffect } from 'react';

// SOLUTION: same measurement, but useLayoutEffect runs synchronously after
// the DOM updates and BEFORE the browser paints. The bar is always correct
// on the very first frame the user sees — no snap.
export default function WithLayoutEffectDemo() {
  const [long, setLong] = useState(false);
  const textRef = useRef(null);
  const [barWidth, setBarWidth] = useState(46);

  useLayoutEffect(() => {
    console.log('[with useLayoutEffect] measuring BEFORE the browser paints');
    if (textRef.current) setBarWidth(textRef.current.offsetWidth);
  }, [long]);

  return (
    <div>
      <button className="btn primary" onClick={() => setLong(l => !l)}>Toggle text length</button>
      <div style={{ marginTop: 12 }}>
        <span ref={textRef} style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}>
          {long ? 'A much longer line of text to measure' : 'Short'}
        </span>
        <div className="bar-track"><div className="bar-fill" style={{ width: barWidth + 'px' }}></div></div>
      </div>
      <p className="code-note">Toggle a few times — the bar matches the text width instantly, every time.</p>
    </div>
  );
}
