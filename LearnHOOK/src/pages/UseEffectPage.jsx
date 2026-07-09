import HookLayout from '../components/HookLayout.jsx';
import WithoutEffectDemo from '../demos/useEffect/WithoutEffect.jsx';
import WithEffectDemo from '../demos/useEffect/WithEffect.jsx';

const content = {
  number: 2,
  title: 'useEffect',
  signature: [
    { text: 'useEffect(() => {' }, { text: '  setup  ', label: 'runs after paint', color: 'var(--primary)' },
    { text: 'return () => {' }, { text: '  cleanup  ', label: 'runs before next effect / unmount', color: 'var(--pink)' },
    { text: '} }, [' }, { text: 'deps', label: 'when to re-run', color: 'var(--accent)' }, { text: '])' },
  ],
  tagline: "The bridge between React and the outside world — timers, subscriptions, browser APIs, network requests, anything that isn't purely 'compute and render'.",

  whatIsIt: "useEffect lets a component run code as a side effect of rendering — code that reaches outside React itself, rather than just computing what to display. You pass it a function; React runs that function after committing the render to the DOM. If your function returns another function, that's the cleanup, which React calls before the effect runs again and once more when the component unmounts.",

  whyNeeded: "Rendering in React is supposed to be a pure calculation: given these props and this state, produce this UI. Side effects — starting a timer, subscribing to a WebSocket, calling an API, reading/writing localStorage — don't belong in that calculation, because they interact with things outside React's control and can't safely run during render itself (React might render more than once, or throw away a render, before actually committing it). useEffect gives those side effects a dedicated, safe place to run, tied to the component's lifecycle, with a matching place to clean them up.",

  problem: {
    text: "Put a side effect directly in the render body and it runs on every single re-render — including re-renders that the effect itself causes. Starting an interval this way doesn't just run once; it starts a brand new interval every time, and the old ones are never cleared.",
    code: `export default function Clock() {
  const [time, setTime] = useState(new Date());

  // ❌ side effect directly in render — runs every render
  setInterval(() => setTime(new Date()), 1000);
  // every setTime call re-renders, which runs this again,
  // which starts ANOTHER interval — they pile up forever

  return <p>{time.toLocaleTimeString()}</p>;
}`,
  },
  solution: {
    text: "Moving the same logic into useEffect with an empty dependency array runs the setup exactly once, and returning a cleanup function guarantees the interval is cleared before it could ever be duplicated.",
    code: `import { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup: clears the OLD interval
  }, []); // empty deps → run once, clean up once

  return <p>{time.toLocaleTimeString()}</p>;
}`,
  },

  internals: "React tracks each effect in the same per-component hook list as useState. After it commits a render's DOM changes, React walks through the list of effects for that component and, for each one whose dependency array changed since last time (or that has no array at all), it first calls the previous cleanup function (if one was returned last time), then runs the new effect function and remembers whatever it returns as the next cleanup. This is also why an empty array [] behaves like 'mount once, unmount once': the dependency comparison never finds a difference, so the effect body never runs again until the component actually unmounts, at which point React runs the final cleanup. Effects run asynchronously, after the browser has already painted the screen — which is exactly why useLayoutEffect exists for the rare cases where that's not acceptable.",

  realWorld: [
    "Fetching data when a component mounts, or re-fetching when an id prop changes.",
    "Subscribing to a WebSocket, a Firebase listener, or a Redux/Zustand store, always paired with an unsubscribe in the cleanup.",
    "Adding a window event listener (resize, scroll, keydown) and removing it in cleanup.",
    "Syncing a piece of state to localStorage, or updating document.title to match the page."
  ],
  whenNotToUse: [
    "For calculations derived purely from existing props/state — just compute them directly in the render body, no effect needed.",
    "For handling a user event (like a button click) — put that logic straight in the event handler, not in an effect watching for a state change caused by that handler.",
    "When you need to measure or adjust the DOM before the user sees anything — that's useLayoutEffect, not useEffect."
  ],
  whenToUse: [
    "Anything that needs to reach outside React: network requests, subscriptions, timers, direct browser APIs.",
    "Syncing React state to an external system, or an external system's changes back into React state.",
    "Whenever the logic genuinely needs to run 'after this component is on the screen', not during the render calculation itself."
  ],

  comparison: {
    title: 'useEffect vs useLayoutEffect', color: 'var(--accent)', bg: 'var(--accent-dim)',
    body: "Identical API, different timing. useEffect is asynchronous and runs after the browser paints — the right default almost always. useLayoutEffect is synchronous and runs before paint, blocking the browser until it finishes — reach for it only when you can point to an actual visible flicker it fixes. Full comparison at hook 08."
  },

  interview: [
    { q: 'What does an empty dependency array, [], actually mean?', a: "Run the effect exactly once, right after the first render, and run its cleanup exactly once, when the component unmounts. React compares the array's contents between renders; an empty array never has anything to compare, so it's treated as 'never changes.'" },
    { q: 'Why is the cleanup function important, concretely?', a: "Without it, anything the effect started (a subscription, an interval, an event listener) keeps running even after the component that created it is gone or has re-run the effect — that's a memory leak, and in the interval/listener case it usually means duplicate, stacking side effects." },
    { q: 'What is a stale closure in the context of useEffect?', a: "When an effect's dependency array is missing a value it actually reads, the effect function keeps referencing whatever that value was when the effect was created — not its current value — because closures capture variables at creation time, not by live reference." },
    { q: 'Does useEffect run before or after the browser paints the screen?', a: "After. React commits the DOM changes, the browser paints them, and only then does React run the queued effects — which is why an effect that measures or mutates layout can cause a visible one-frame flicker (see useLayoutEffect)." },
  ],
  mistakes: [
    { bad: "Forgetting the cleanup function when subscribing to something.", fix: "Any time an effect starts something (interval, listener, subscription), return a function that undoes exactly that thing." },
    { bad: 'Omitting a variable the effect actually uses from the dependency array "to stop it re-running so often."', fix: "Include everything the effect reads. If re-running too often is the real problem, fix it with useCallback/useMemo on the dependency itself, not by lying to the dependency array." },
    { bad: 'Putting an async function directly as the effect callback: useEffect(async () => {...}).', fix: "useEffect's callback can't return a Promise (React expects a cleanup function or nothing back). Define an async function inside the effect and call it immediately instead." },
    { bad: 'Using useEffect to respond to a button click by watching a state variable it set.', fix: "Just put that logic directly inside the click handler — no need to round-trip through state and an effect for something that's already inside an event." },
  ],

  demoLabel: 'clock.jsx',
};

export default function UseEffectPage() {
  return <HookLayout content={content} WithoutDemo={WithoutEffectDemo} WithDemo={WithEffectDemo} />;
}
