import HookLayout from '../components/HookLayout.jsx';
import WithoutLayoutEffectDemo from '../demos/useLayoutEffect/WithoutLayoutEffect.jsx';
import WithLayoutEffectDemo from '../demos/useLayoutEffect/WithLayoutEffect.jsx';

const content = {
  number: 8,
  title: 'useLayoutEffect',
  signature: [
    { text: 'useLayoutEffect(() => {' }, { text: '  measure / mutate DOM  ', label: 'runs synchronously, before paint', color: 'var(--primary)' },
    { text: '}, [' }, { text: 'deps', label: '', color: 'var(--accent)' }, { text: '])' },
  ],
  tagline: "useEffect's stricter sibling: identical API, but it blocks the browser from painting until it finishes.",

  whatIsIt: "useLayoutEffect has the exact same signature as useEffect — a setup function, an optional returned cleanup function, a dependency array — but a different moment in time when it runs. React calls it synchronously right after updating the DOM, and before the browser has painted anything to the screen. useEffect, by contrast, runs after the paint has already happened.",

  whyNeeded: "Some DOM work has to be invisible to the user — measuring an element's size and repositioning something based on that measurement (a tooltip, a popover, an auto-growing textarea) needs to happen before the user ever sees the 'wrong' intermediate state. If that measure-and-adjust logic runs in useEffect, the browser may paint the incorrect layout first, then a moment later paint the corrected one — a visible flicker. useLayoutEffect exists to close that gap by running before the paint, at the cost of briefly blocking the browser while it does.",

  problem: {
    text: "Measuring a DOM node's width inside useEffect means the browser can paint the stale/wrong width first, and only fix it a frame later once the effect actually runs.",
    code: `function AutoWidthBar({ text }) {
  const textRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // ❌ this runs AFTER the browser already painted
    setWidth(textRef.current.offsetWidth);
  }, [text]);

  return (
    <div>
      <span ref={textRef}>{text}</span>
      <div className="bar" style={{ width }} />
      {/* can visibly snap to the right width a beat late */}
    </div>
  );
}`,
  },
  solution: {
    text: "Swapping useEffect for useLayoutEffect makes the exact same measurement happen before the browser paints, so the bar is correct on the very first frame the user actually sees.",
    code: `function AutoWidthBar({ text }) {
  const textRef = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    // ✅ runs BEFORE the browser paints
    setWidth(textRef.current.offsetWidth);
  }, [text]);

  return (
    <div>
      <span ref={textRef}>{text}</span>
      <div className="bar" style={{ width }} />
      {/* always correct on the first paint, no snap */}
    </div>
  );
}`,
  },

  internals: "After React computes and applies changes to the real DOM for a render, it has two queues of effects to run: layout effects (useLayoutEffect) and passive effects (useEffect). Layout effects run synchronously, immediately after the DOM mutation and before the browser gets a chance to paint that frame — the browser is effectively paused waiting for them to finish. Passive effects are scheduled to run afterward, asynchronously, once the browser has already painted, which is why they never block visible updates but can theoretically show a stale frame for one tick. Because useLayoutEffect blocks painting, any slow, expensive work inside it directly delays the user seeing anything new — which is the core tradeoff: guaranteed visual consistency, at the cost of blocking rendering while it runs.",

  realWorld: [
    "Positioning a tooltip or popover based on the measured size/position of its target element.",
    "Synchronizing scroll position (e.g. keeping a chat window scrolled to the bottom) right after new content is added, before the user sees the jump.",
    "Measuring text to auto-size a textarea or container without a visible resize flicker.",
    "Any animation library that needs to read layout and immediately apply a style before the browser paints the 'before' state."
  ],
  whenNotToUse: [
    "As the default effect hook — useEffect is the right choice for the vast majority of side effects (data fetching, subscriptions, timers) that don't touch visible layout.",
    "For anything slow or expensive — since it blocks painting, heavy work here makes the whole page feel less responsive.",
    "In code that also needs to run identically during server-side rendering — useLayoutEffect doesn't run on the server and React will warn about it in SSR contexts; useEffect is the safer default there."
  ],
  whenToUse: [
    "You've identified an actual, visible flicker caused by a DOM measurement/adjustment happening in useEffect.",
    "The work inside is fast — a measurement and a state update, not anything heavy.",
    "The visual correctness of the very first frame genuinely matters for this particular UI (tooltips, auto-scroll, layout-sensitive animations)."
  ],

  comparison: {
    title: 'useLayoutEffect vs useEffect', color: 'var(--primary)', bg: 'var(--primary-dim)',
    body: "Think 'before paint' vs 'after paint.' useLayoutEffect trades a bit of performance (it blocks the browser) for guaranteed visual consistency on the first frame. useEffect trades a tiny, usually imperceptible delay for never blocking the browser at all — which is why it's the correct default, and useLayoutEffect is the deliberate exception."
  },

  interview: [
    { q: 'What is the core timing difference between useEffect and useLayoutEffect?', a: "useLayoutEffect runs synchronously right after the DOM is updated, before the browser paints that frame. useEffect runs asynchronously after the browser has already painted. The API (setup function, optional cleanup, dependency array) is otherwise identical." },
    { q: 'Why would using useLayoutEffect too liberally hurt performance?', a: "Because it blocks the browser from painting until it finishes, any slow work placed inside it directly delays the user seeing the next frame — unlike useEffect, which never blocks painting no matter how long it takes." },
    { q: 'Does useLayoutEffect run on the server during server-side rendering?', a: "No — there's no DOM or paint step on the server, so useLayoutEffect doesn't run there, and React will warn (in development) if it's used in a component that's server-rendered without also handling the client-only case." },
    { q: 'Give a concrete example of a bug useLayoutEffect fixes that useEffect would not.', a: "A tooltip that measures its own width to reposition itself so it doesn't overflow the viewport — with useEffect, the tooltip can briefly render at the wrong (overflowing) position before snapping into place; useLayoutEffect measures and repositions before that first frame is ever shown." },
  ],
  mistakes: [
    { bad: 'Reaching for useLayoutEffect as the default whenever writing an effect "just to be safe."', fix: "Default to useEffect always. Only switch to useLayoutEffect once you can point to an actual, observable visual flicker it fixes — most effects don't touch layout at all." },
    { bad: 'Putting expensive computation or network calls inside useLayoutEffect.', fix: "Keep it to fast DOM measurements and immediate style/state adjustments — move anything slow (fetches, heavy calculations) to a regular useEffect instead." },
    { bad: 'Using useLayoutEffect in code that also needs to run correctly during server-side rendering.', fix: "Guard it behind a client-only check, or use useEffect and accept the small measurement delay — useLayoutEffect produces warnings when it runs in an SSR-rendered component with no client hydration yet." },
    { bad: "Assuming useLayoutEffect always eliminates flicker with zero cost.", fix: "It eliminates the specific visual flicker from delayed layout reads, but does so by blocking the browser — it has a real performance cost, not a free one." },
  ],

  demoLabel: 'measure-and-sync.jsx',
};

export default function UseLayoutEffectPage() {
  return <HookLayout content={content} WithoutDemo={WithoutLayoutEffectDemo} WithDemo={WithLayoutEffectDemo} />;
}
