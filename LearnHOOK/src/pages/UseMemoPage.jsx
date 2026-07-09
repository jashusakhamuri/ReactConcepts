import HookLayout from '../components/HookLayout.jsx';
import WithoutMemoDemo from '../demos/useMemo/WithoutMemo.jsx';
import WithMemoDemo from '../demos/useMemo/WithMemo.jsx';

const content = {
  number: 6,
  title: 'useMemo',
  signature: [
    { text: 'const ' }, { text: 'value', label: 'memoized result', color: 'var(--primary)' }, { text: ' = useMemo(() => ' },
    { text: 'expensiveCalc()', label: 'only re-runs when deps change', color: 'var(--pink)' }, { text: ', [' },
    { text: 'deps', label: '', color: 'var(--accent)' }, { text: '])' },
  ],
  tagline: "Cache the result of a calculation between renders, and only redo the work when the inputs actually change.",

  whatIsIt: "useMemo takes a function and a dependency array, and returns the function's return value. On the first render, it runs the function and remembers the result. On every later render, it compares the dependency array to last time — if nothing changed, it hands back the remembered value without running the function again; if something changed, it re-runs the function and remembers the new result.",

  whyNeeded: "Every re-render of a component re-runs its entire function body from top to bottom, including any calculations inside it — even ones that have nothing to do with whatever triggered that particular re-render. For a cheap calculation that's irrelevant, but for something genuinely expensive (sorting/filtering a big list, heavy math, complex derived data), redoing it on every unrelated render wastes real time and can make the UI feel sluggish. useMemo lets you skip that repeated work when the inputs haven't changed.",

  problem: {
    text: "A component with a large, expensive calculation recomputes it on every render — even ones caused by state that has nothing to do with the calculation's inputs.",
    code: `function ProductList({ items }) {
  const [tick, setTick] = useState(0); // unrelated state

  // ❌ recalculated on EVERY render, even ones caused by 'tick'
  const sorted = items
    .slice()
    .sort((a, b) => expensiveScore(b) - expensiveScore(a));

  return (
    <div>
      <button onClick={() => setTick(t => t + 1)}>Refresh UI</button>
      {sorted.map(item => <Row key={item.id} item={item} />)}
    </div>
  );
}`,
  },
  solution: {
    text: "Wrapping the same calculation in useMemo with items as the dependency means it only actually re-sorts when items changes — clicking the unrelated button reuses the cached result instantly.",
    code: `function ProductList({ items }) {
  const [tick, setTick] = useState(0);

  // ✅ only recalculates when 'items' changes
  const sorted = useMemo(
    () => items.slice().sort((a, b) => expensiveScore(b) - expensiveScore(a)),
    [items]
  );

  return (
    <div>
      <button onClick={() => setTick(t => t + 1)}>Refresh UI</button>
      {sorted.map(item => <Row key={item.id} item={item} />)}
    </div>
  );
}`,
  },

  internals: "useMemo stores two things in its hook slot: the last computed value, and the last dependency array. On each render, React compares the new dependency array to the stored one, entry by entry, using Object.is (the same comparison React uses for state). If every entry is unchanged, React skips calling your function entirely and returns the stored value. If anything differs (or it's the first render), React calls the function, stores the fresh result and the new dependency array, and returns the new value. Because this is a rendering-time optimization rather than a lifecycle event, useMemo's function runs during render itself (unlike useEffect) — which means it should be a pure calculation with no side effects, since React may in principle discard and redo memoized values in future versions for memory management.",

  realWorld: [
    "Filtering, sorting, or grouping a large array before rendering it.",
    "Expensive derived calculations: statistics, aggregations, complex formatting of big datasets.",
    "Keeping an object or array reference stable across renders so a child wrapped in React.memo doesn't re-render just because a new (but equal) object was created.",
    "Precomputing something like a regex, a parsed structure, or a lookup map from raw data."
  ],
  whenNotToUse: [
    "For cheap calculations — comparing dependency arrays has its own small cost, so memoizing trivial math can end up slower, not faster.",
    "As a default habit applied everywhere 'just in case' — it adds cognitive overhead and code noise disproportionate to the benefit.",
    "As a guarantee — treat it as a hint to React, not an ironclad promise the calculation will never re-run."
  ],
  whenToUse: [
    "You've identified a genuinely expensive calculation (measurable lag, not a guess) that runs on every render.",
    "You need referential stability for an object/array passed to a memoized child or used as another hook's dependency.",
    "The dependency array is small and stable, so the comparison itself stays cheap relative to the work it's saving."
  ],

  comparison: {
    title: 'useMemo vs useCallback', color: 'var(--pink)', bg: 'var(--pink-dim)',
    body: "Same caching mechanism underneath, different cargo. useMemo(fn, deps) caches what fn returns. useCallback(fn, deps) caches fn itself — it's literally shorthand for useMemo(() => fn, deps). Reach for useCallback specifically when the thing that needs a stable identity is a function. Full comparison at hook 07."
  },

  interview: [
    { q: 'Is useMemo a guarantee that the calculation will never re-run unnecessarily?', a: "No — it's described in React's own docs as a performance hint, not a guarantee. React is allowed, in principle, to discard memoized values (for memory reasons) and recompute them, so code should still behave correctly even if the memoization doesn't hold." },
    { q: 'How does useMemo decide whether to recompute?', a: "It compares each entry in the new dependency array to the previous one using the same reference-equality check (Object.is) React uses for state — if every entry is unchanged, it returns the cached value without calling the function again." },
    { q: 'Can useMemo have side effects inside its callback?', a: "It shouldn't — the callback runs synchronously during render, and render is supposed to stay pure. Side effects belong in useEffect, not useMemo." },
    { q: 'When would useMemo actually make performance worse?', a: "When the wrapped calculation is cheap — the overhead of storing and comparing the dependency array on every render can exceed the cost of just recalculating the value directly." },
  ],
  mistakes: [
    { bad: 'Wrapping trivial calculations (e.g. a.length + b.length) in useMemo "for performance."', fix: "Only memoize calculations that are measurably expensive — for cheap math, the comparison overhead isn't worth paying." },
    { bad: 'Leaving out a dependency the calculation actually reads.', fix: "Include every value the function closes over — same rule as useEffect. Missing dependencies mean stale results." },
    { bad: "Treating useMemo's cache as guaranteed to persist, and relying on it for correctness (not just performance).", fix: "Design the component so it produces the correct result even if useMemo recalculates every render — memoization should only ever be an optimization, never a requirement for correctness." },
    { bad: 'Using useMemo to cache a function instead of useCallback.', fix: "useMemo(() => fn, deps) works, but useCallback(fn, deps) says the same thing more clearly and is the idiomatic choice for functions." },
  ],

  demoLabel: 'prime-counter.jsx',
};

export default function UseMemoPage() {
  return <HookLayout content={content} WithoutDemo={WithoutMemoDemo} WithDemo={WithMemoDemo} />;
}
