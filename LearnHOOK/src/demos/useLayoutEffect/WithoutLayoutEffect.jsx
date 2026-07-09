import { useState, useRef, useEffect } from 'react';

// PROBLEM: measuring the text's width inside useEffect means the browser is
// free to paint the OLD bar width first, and only afterwards does the
// effect run, measure the new width, and correct it — a visible one-frame
// snap.
export default function WithoutLayoutEffectDemo() {
  const [long, setLong] = useState(false);
  const textRef = useRef(null);
  const [barWidth, setBarWidth] = useState(46);

  useEffect(() => {
    console.log('[without useLayoutEffect] measuring AFTER the browser already painted');
    if (textRef.current) setBarWidth(textRef.current.offsetWidth);
  }, [long]);

  return (
    <div>
      <button className="btn" onClick={() => setLong(l => !l)}>Toggle text length</button>
      <div style={{ marginTop: 12 }}>
        <span ref={textRef} style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}>
          {long ? 'A much longer line of text to measure' : 'Short'}
        </span>
        <div className="bar-track"><div className="bar-fill" style={{ width: barWidth + 'px' }}></div></div>
      </div>
      <p className="code-note">Toggle a few times and watch closely — the bar can visibly snap a beat late instead of matching instantly.</p>
    </div>
  );
}
