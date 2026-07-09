import HookLayout from '../components/HookLayout.jsx';
import WithoutRefDemo from '../demos/useRef/WithoutRef.jsx';
import WithRefDemo from '../demos/useRef/WithRef.jsx';

const content = {
  number: 3,
  title: 'useRef',
  signature: [
    { text: 'const ' }, { text: 'ref', label: 'mutable box', color: 'var(--primary)' }, { text: ' = useRef(' },
    { text: 'initialValue', label: 'ref.current starts here', color: 'var(--accent)' }, { text: ')' },
    { text: '   // ' }, { text: 'ref.current', label: 'read / write anytime', color: 'var(--pink)' },
  ],
  tagline: "A mutable value that survives across renders — but changing it never triggers a re-render. Also how you grab a real DOM node.",

  whatIsIt: "useRef returns a plain, mutable object shaped like { current: initialValue }. React keeps that exact object alive for the entire lifetime of the component instance, but writing to ref.current is completely invisible to React's rendering system — nothing about touching it schedules a re-render or a comparison of any kind.",

  whyNeeded: "Two problems keep coming up that useState can't solve cleanly: needing a value that persists across renders but genuinely should never cause a re-render (an interval ID, a previous value, a click counter nobody displays), and needing direct access to an actual DOM node (to call .focus(), read .offsetWidth, or scroll something into view) — something React's declarative model doesn't hand you automatically. useRef solves both with the same simple mechanism: a stable, mutable box.",

  problem: {
    text: "Without a ref, there are two rough workarounds: use useState for a value that has no business causing a re-render (wasteful), or reach outside React entirely with document.querySelector to grab a DOM node (fragile, and no longer something React is aware of).",
    code: `export default function Example() {
  const [clicks, setClicks] = useState(0); // ❌ re-renders just to count

  function focusInput() {
    // ❌ escaping React entirely to find the node
    document.querySelector('#my-input').focus();
  }

  return (
    <div>
      <input id="my-input" />
      <button onClick={() => setClicks(c => c + 1)}>
        Clicked {clicks} times
      </button>
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}`,
  },
  solution: {
    text: "A DOM ref gets attached with the ref={} prop and React fills in ref.current with the actual node once it's mounted — no querySelector needed. A plain value ref just holds a number that updates without ever forcing a re-render.",
    code: `import { useRef } from 'react';

export default function Example() {
  const inputRef = useRef(null);   // will hold the real <input> DOM node
  const clicksRef = useRef(0);     // a counter with no UI impact

  function focusInput() {
    inputRef.current.focus();      // direct, React-native access
  }

  function trackClick() {
    clicksRef.current += 1;        // no re-render happens
  }

  return (
    <div>
      <input ref={inputRef} />
      <button onClick={trackClick}>Track click</button>
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}`,
  },

  internals: "useRef, under the hood, is close to the simplest hook there is: on the first render it creates a single object, { current: initialValue }, stores it in the component's hook slot (same mechanism as useState), and returns that exact same object reference on every subsequent render — React never recreates it and never inspects or compares .current against anything. When you pass a ref to a JSX element via the ref={} attribute, React itself writes the real DOM node into ref.current after that element is mounted, and clears it back to null after it's removed. Because reading/writing .current triggers none of React's diffing or scheduling machinery, it's fundamentally 'outside' the render cycle — which is exactly what makes it safe for values that shouldn't cause redraws, and unsafe to rely on for anything that should show up in the UI.",

  realWorld: [
    "Focusing an input automatically, e.g. right after a form error or modal opens.",
    "Storing a setInterval/setTimeout ID so it can be cleared later without it living in state.",
    "Tracking a 'previous value' of a prop or state variable to compare against the current one.",
    "Measuring a DOM element's size or position (paired with useLayoutEffect for zero-flicker reads)."
  ],
  whenNotToUse: [
    "Any value the user is supposed to see on screen — that belongs in useState, since updating a ref alone won't repaint anything.",
    "As a substitute for state 'to avoid re-renders' when the value genuinely does need to be reflected in the UI eventually.",
    "Inside a dependency array expecting an effect to re-run when the ref's value changes — refs aren't reactive; the dependency check will never fire from a ref change."
  ],
  whenToUse: [
    "You need a direct handle on a DOM node: focus, scroll position, measuring size, integrating a non-React library.",
    "You need to remember something across renders that has zero effect on what's displayed.",
    "You need a mutable container for something like a timer ID, a previous value, or an in-flight request flag."
  ],

  comparison: {
    title: 'useRef vs useState', color: 'var(--warn)', bg: 'var(--warn-dim)',
    body: "Both persist a value across renders — the entire difference is about re-rendering. useState says 'this changed, please redraw the UI.' useRef says 'remember this quietly, don't redraw anything.' If you're not sure which to use, ask: does the screen need to look different because of this value? If yes, useState. If no, useRef."
  },

  interview: [
    { q: 'Does changing ref.current cause a re-render?', a: "No, never. React has no mechanism watching ref.current for changes — it's a plain mutable object, and writing to it is invisible to the rendering system entirely." },
    { q: 'Why is ref.current sometimes null when you read it right after the component mounts?', a: "Refs attached to DOM elements are only filled in by React after that element is actually rendered into the DOM. Reading a DOM ref during the render itself (rather than in an effect or event handler) can catch it before that assignment has happened." },
    { q: "Can useRef be used to store the previous value of a prop or state variable? How?", a: "Yes — store the current value into a ref inside a useEffect that depends on it, right after using the ref's existing value for comparison. Since the effect runs after render, the ref still holds last render's value while the new render is happening, giving you a clean 'previous vs current' comparison." },
    { q: 'Is the object returned by useRef the same object on every render?', a: "Yes — React creates it once on the first render and returns that exact same object reference every time after, only ever mutating its .current property." },
  ],
  mistakes: [
    { bad: 'Using a ref to hold data the UI needs to display, expecting it to update on screen.', fix: "If it needs to be visible, it needs to be state. Refs bypass rendering entirely — updating one is a no-op as far as the screen is concerned." },
    { bad: 'Reading ref.current during the render body and expecting the latest DOM measurement.', fix: "Read DOM refs inside useEffect / useLayoutEffect or event handlers, after the DOM has actually been updated — not directly in the component's render logic." },
    { bad: "Adding a ref to a hook's dependency array, expecting the effect to re-run when it changes.", fix: "Refs aren't reactive — dependency arrays only track values React compares between renders, and ref objects never change identity, so this dependency will never trigger a re-run." },
    { bad: 'Overusing refs to avoid "too many re-renders" for values that really do belong in the UI.', fix: "Re-renders themselves aren't the enemy — hiding UI-relevant data in a ref just means the screen goes out of sync with the real value." },
  ],

  demoLabel: 'focus-and-track.jsx',
};

export default function UseRefPage() {
  return <HookLayout content={content} WithoutDemo={WithoutRefDemo} WithDemo={WithRefDemo} />;
}
