import HookLayout from '../components/HookLayout.jsx';
import WithoutStateDemo from '../demos/useState/WithoutState.jsx';
import WithStateDemo from '../demos/useState/WithState.jsx';

const content = {
  number: 1,
  title: 'useState',
  signature: [
    { text: 'const [' }, { text: 'state', label: 'current value', color: 'var(--primary)' }, { text: ', ' },
    { text: 'setState', label: 'updater fn', color: 'var(--pink)' }, { text: '] = useState(' },
    { text: 'initialValue', label: 'first render only', color: 'var(--accent)' }, { text: ')' },
  ],
  tagline: "The starting point for all component memory. Gives a function component a value that survives between renders, plus a way to change it.",

  whatIsIt: "useState is a function that hands a component a piece of state — a value React remembers between renders — plus a setter function to update it. It returns a pair: the current value, and a function to change it, almost always destructured with array syntax as [value, setValue].",

  whyNeeded: "Regular JavaScript variables inside a function component don't survive re-renders — every time the component function runs again, any 'let' or 'const' declared inside it is recreated from scratch. React also has no way of knowing when a plain variable changes, so even if you tracked a value in one, the screen would never update to reflect it. useState solves both problems at once: React stores the value outside the function itself (so it survives), and calling the setter tells React 'something changed, please re-render.'",

  problem: {
    text: "Try tracking a counter with a plain variable. Clicking the button really does increment the number in memory — but since React was never told anything changed, it never re-renders, and the screen stays frozen at its initial value forever.",
    code: `export default function Counter() {
  let count = 0; // just a normal variable

  function increment() {
    count = count + 1;
    console.log(count); // this DOES go up...
  }

  return (
    <div>
      <button onClick={increment}>+1</button>
      <p>{count}</p>       {/* ...but this NEVER changes */}
    </div>
  );
}`,
  },
  solution: {
    text: "useState replaces the plain variable with a value React actively tracks, and the setter is the official way to change it — every call schedules a re-render with the new value already in place.",
    code: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1); // tells React: re-render with this new value
  }

  return (
    <div>
      <button onClick={increment}>+1</button>
      <p>{count}</p>       {/* updates correctly every click */}
    </div>
  );
}`,
  },

  internals: "React keeps a hidden array (a 'fiber' of hooks) attached to each component instance, in the exact order hooks are called. On the first render, useState pushes a new slot into that array holding your initial value. On every later render, useState doesn't re-run your initializer — it just hands back whatever is currently sitting in that slot. Calling setState doesn't mutate the value in place; it schedules a new render where that slot will hold the new value instead, and React compares it to decide whether the UI actually needs to change (this is why passing the exact same value/reference can sometimes skip a re-render). Because state is matched to hooks purely by call order, hooks can never be called conditionally or inside loops — doing so would shift every hook after it into the wrong slot.",

  realWorld: [
    "A form input's text, a checkbox's checked state, a dropdown's selected option.",
    "A boolean flag for 'is this modal open', 'is this loading', 'is this menu expanded'.",
    "A running total, a step in a wizard, the currently selected tab.",
    "Local UI-only data that no other component needs to know about."
  ],
  whenNotToUse: [
    "When the value never needs to trigger a re-render — that's what useRef is for (timers, DOM nodes, instance variables).",
    "When you have several useState calls that always change together in complex ways — that's a sign to move to useReducer.",
    "When the value actually belongs to a parent or many components need it — lift it up or use useContext instead of duplicating local state."
  ],
  whenToUse: [
    "Any single, independent value that the UI needs to react to.",
    "The value comes from a simple event: a click, a keystroke, a toggle.",
    "As the default choice for local component state — reach for something else only once useState starts feeling awkward."
  ],

  comparison: {
    title: 'useState vs useReducer', color: 'var(--pink)', bg: 'var(--pink-dim)',
    body: "If you catch yourself writing several useState calls that all need to update together, or the 'next state' depends on a chain of logic around the current one, that's the signal to graduate to useReducer (hook 04) — same idea, but all the transition rules live in one place."
  },

  interview: [
    { q: 'Why does calling the state setter twice in a row with count + 1 only increment once?', a: "Because React batches state updates within an event handler and both calls read the SAME stale `count` from that render's closure — you end up doing count+1 twice with the same starting value. Use the functional form, setCount(c => c + 1), so each call operates on the true latest value." },
    { q: 'Is setState synchronous?', a: "No. React schedules the update and re-renders afterward (batched together with other updates in the same event when possible), so reading the state variable immediately after calling the setter still shows the old value." },
    { q: "What happens if you call useState conditionally, inside an if statement?", a: "It breaks the Rules of Hooks. React matches hook calls to their state purely by the order they're called in — skipping a useState call on some renders shifts every subsequent hook into the wrong slot, causing bugs or a hard crash." },
    { q: 'Does useState(0) reset to 0 on every render?', a: "No — the initial value is only used on the very first render. On every render after that, useState returns whatever value is currently stored, ignoring the argument entirely." },
  ],
  mistakes: [
    { bad: "setCount(count + 1) called multiple times expecting it to add up each time.", fix: "Use the functional updater form: setCount(prev => prev + 1). It always operates on the true latest value instead of a stale snapshot." },
    { bad: 'Mutating state directly, e.g. list.push(item) then setList(list).', fix: "Always create a new array/object: setList([...list, item]). React compares references to decide whether to re-render, and a mutated-in-place object looks identical." },
    { bad: "Storing derived data in state that could just be calculated during render.", fix: "If a value can be computed from existing state/props, compute it directly in the render body instead of duplicating it in another useState." },
    { bad: 'Calling useState inside a condition or loop.', fix: "Always call hooks at the top level of the component, unconditionally, in the same order every render." },
  ],

  demoLabel: 'counter.jsx',
};

export default function UseStatePage() {
  return <HookLayout content={content} WithoutDemo={WithoutStateDemo} WithDemo={WithStateDemo} />;
}
