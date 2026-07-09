import { useState } from 'react';

// PROBLEM: two things going wrong here.
// 1) useState is used just to count clicks — a value nobody needs to see —
//    so every click forces a full re-render for no visual reason.
// 2) Focusing the input has to reach outside React entirely with
//    document.querySelector, because there's no React-native way to grab a
//    DOM node without a ref.
export default function WithoutRefDemo() {
  const [clicks, setClicks] = useState(0); // ❌ forces a re-render just to count

  function trackClick() {
    setClicks(c => c + 1);
    console.log('[without useRef] state updated just to track a click — full re-render incoming');
  }

  function focusInput() {
    const el = document.querySelector('#without-ref-input'); // ❌ bypassing React
    if (el) el.focus();
    console.log('[without useRef] focused via document.querySelector — fighting React instead of using it');
  }

  console.log('[without useRef] render happened, clicks =', clicks);

  return (
    <div>
      <input id="without-ref-input" type="text" placeholder="Type…" />
      <div className="row">
        <button className="btn" onClick={trackClick}>Track click ({clicks})</button>
        <button className="btn" onClick={focusInput}>Focus input (via querySelector)</button>
      </div>
      <p className="code-note">Every "Track click" causes a real re-render just to update a number nothing on screen actually needs.</p>
    </div>
  );
}
