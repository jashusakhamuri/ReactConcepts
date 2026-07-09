import HookLayout from '../components/HookLayout.jsx';
import WithoutCallbackDemo from '../demos/useCallback/WithoutCallback.jsx';
import WithCallbackDemo from '../demos/useCallback/WithCallback.jsx';

const content = {
  number: 7,
  title: 'useCallback',
  signature: [
    { text: 'const ' }, { text: 'handler', label: 'memoized function', color: 'var(--primary)' }, { text: ' = useCallback(() => {' },
    { text: ' ... ', label: 'same fn identity while deps hold', color: 'var(--pink)' }, { text: '}, [' },
    { text: 'deps', label: '', color: 'var(--accent)' }, { text: '])' },
  ],
  tagline: "Keeps a function's identity stable across renders, so components downstream can tell 'nothing really changed'.",

  whatIsIt: "useCallback returns the same function reference across renders, as long as its dependency array hasn't changed — instead of the brand-new function object JavaScript would normally create every time the component re-renders. It's functionally identical to useMemo(() => fn, deps); it just caches a function instead of caches a computed value.",

  whyNeeded: "Every time a component function runs, any inline function defined inside it (like an onClick handler) is a completely new function object, even if the code inside is byte-for-byte identical to the previous render. That's invisible almost everywhere — except when that function is passed as a prop to a child wrapped in React.memo. React.memo skips re-rendering a child only if its props are reference-equal to last time; a new function reference every render means 'the props changed' as far as React.memo is concerned, defeating the optimization completely. useCallback exists specifically to keep that function reference stable so React.memo (or any other identity-based check) can actually do its job.",

  problem: {
    text: "Even with the child wrapped in React.memo, a new inline handler every render means the child's props are never actually equal to last time — so it re-renders anyway, exactly as if React.memo weren't there at all.",
    code: `const Child = React.memo(function Child({ onClick }) {
  console.log('Child rendered');
  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // ❌ a brand-new function every render
  const handleClick = () => console.log('clicked');

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Re-render parent ({count})
      </button>
      <Child onClick={handleClick} />
      {/* Child re-renders every time, despite React.memo */}
    </div>
  );
}`,
  },
  solution: {
    text: "useCallback with an empty dependency array keeps handleClick's identity exactly the same on every render — now React.memo can correctly see that Child's props are unchanged and skip re-rendering it.",
    code: `const Child = React.memo(function Child({ onClick }) {
  console.log('Child rendered'); // now only logs once
  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // ✅ same function reference every render
  const handleClick = useCallback(() => console.log('clicked'), []);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Re-render parent ({count})
      </button>
      <Child onClick={handleClick} />
      {/* Child no longer re-renders on unrelated parent updates */}
    </div>
  );
}`,
  },

  internals: "useCallback is implemented, quite literally, as useMemo(() => fn, deps) — instead of returning the result of calling a function, it returns the function itself as the 'value' being cached. On each render, React compares the dependency array to last time using the same reference-equality checks it uses for useMemo and useState; if unchanged, it hands back the exact same function object from the previous render rather than the newly created one from this render (the newly created one is simply discarded). This only matters at all because of how JavaScript works: two functions with identical code are still two distinct objects in memory unless something explicitly reuses the same one — useCallback is that 'something.'",

  realWorld: [
    "Passing event handlers down to a child component wrapped in React.memo, to actually get the benefit of that memoization.",
    "Providing a stable function as a dependency of another hook (like useEffect) so that effect doesn't re-run every render just because the function was recreated.",
    "Debounced or throttled handlers, where the wrapped function's identity needs to stay the same for the debounce/throttle logic to work correctly across renders.",
    "Callback props handed to custom hooks or context values that themselves rely on reference stability."
  ],
  whenNotToUse: [
    "For handlers that stay entirely local and are never passed to a memoized child or used as a dependency elsewhere.",
    "When the child receiving the handler isn't wrapped in React.memo (or an equivalent) — without that on the receiving end, useCallback changes nothing observable.",
    "As a blanket habit on every function in a component 'for performance' — it has its own small overhead and adds visual noise for no real gain in most cases."
  ],
  whenToUse: [
    "The function is passed as a prop to a component wrapped in React.memo.",
    "The function is used inside another hook's dependency array and you want to avoid that hook re-running on every render.",
    "You've confirmed (not guessed) that the extra re-renders being prevented are actually a measurable problem."
  ],

  comparison: {
    title: 'useCallback vs useMemo', color: 'var(--accent)', bg: 'var(--accent-dim)',
    body: "They're the same tool wearing two names. useMemo caches a computed value; useCallback caches a function reference. useCallback(fn, deps) is exactly equivalent to useMemo(() => fn, deps) — pick whichever name matches what you're actually trying to keep stable."
  },

  interview: [
    { q: 'Is useCallback(fn, deps) different from useMemo(() => fn, deps)?', a: "No — they're functionally identical. useCallback is simply a more readable name for the specific case of memoizing a function rather than a computed value." },
    { q: 'Does useCallback alone prevent a child component from re-rendering?', a: "No, by itself it only stabilizes the function's identity. It only actually prevents a re-render if the receiving component is wrapped in React.memo (or does its own manual prop comparison) — otherwise the child re-renders regardless of whether its props changed." },
    { q: "Why would you put a function in a useEffect's dependency array, and how does useCallback help there?", a: "If an effect calls a function defined in the component and that function is included (correctly) in the dependency array, a new function identity every render would make the effect re-run every render too. Wrapping that function in useCallback keeps its identity stable so the effect only re-runs when its real logical dependencies change." },
    { q: 'What happens if you forget a dependency in useCallback that the function actually uses?', a: "The function keeps closing over the old value from whenever it was created — a stale closure — the same bug that happens with a missing dependency in useEffect or useMemo." },
  ],
  mistakes: [
    { bad: 'Wrapping every event handler in useCallback regardless of whether it goes anywhere that benefits.', fix: "Only reach for it when the function is passed to a memoized child or used as a dependency elsewhere — otherwise it's pure overhead with no payoff." },
    { bad: "Using useCallback on a handler passed to a child that isn't wrapped in React.memo.", fix: "Stabilizing the function does nothing on its own — pair it with React.memo on the receiving component, or there's no effect to observe." },
    { bad: 'Missing a dependency the callback closes over, causing it to use stale values.', fix: "List every value from the surrounding scope that the function actually reads, exactly like useEffect's dependency array." },
    { bad: "Assuming useCallback prevents the function from being recreated at all.", fix: "It still creates a new function on renders where the dependencies changed — it only reuses the old one when the dependencies are the same." },
  ],

  demoLabel: 'memoized-child.jsx',
};

export default function UseCallbackPage() {
  return <HookLayout content={content} WithoutDemo={WithoutCallbackDemo} WithDemo={WithCallbackDemo} />;
}
