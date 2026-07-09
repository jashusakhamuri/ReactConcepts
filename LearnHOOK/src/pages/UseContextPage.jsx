import HookLayout from '../components/HookLayout.jsx';
import WithoutContextDemo from '../demos/useContext/WithoutContext.jsx';
import WithContextDemo from '../demos/useContext/WithContext.jsx';

const content = {
  number: 5,
  title: 'useContext',
  signature: [
    { text: 'const ' }, { text: 'value', label: 'nearest Provider value', color: 'var(--primary)' }, { text: ' = useContext(' },
    { text: 'SomeContext', label: 'created with createContext()', color: 'var(--accent)' }, { text: ')' },
  ],
  tagline: "Reach up the component tree and grab a value without threading it through every layer of props in between.",

  whatIsIt: "useContext reads the current value of a Context — an object created with createContext() elsewhere in the app. Some ancestor component wraps part of the tree in <SomeContext.Provider value={...}>, and any descendant, no matter how deeply nested, can call useContext(SomeContext) to read that value directly.",

  whyNeeded: "Props only flow one level at a time, from parent to direct child. When a deeply nested component needs a value — the current theme, the logged-in user, the selected language — that value has to be threaded as a prop through every component in between, even the ones that never use it themselves, just to hand it further down. That pattern is called 'prop drilling,' and it makes components harder to reuse (they now require props they don't actually care about) and refactors more error-prone (moving a component means re-threading the chain). useContext lets any descendant skip straight to the source.",

  problem: {
    text: "TopLayer and MiddleLayer below don't use theme at all — they exist purely to forward it to DeepChild, the only component that actually needs it.",
    code: `function DeepChild({ theme }) {
  return <div className={theme}>Themed content</div>;
}
function MiddleLayer({ theme }) {
  // doesn't use theme, just forwards it
  return <DeepChild theme={theme} />;
}
function TopLayer({ theme }) {
  // doesn't use theme either, just forwards it
  return <MiddleLayer theme={theme} />;
}

function App() {
  const [theme] = useState('light');
  return <TopLayer theme={theme} />;
}`,
  },
  solution: {
    text: "With context, only the Provider (near the top) and the actual consumer (DeepChild) know about theme at all — everything in between passes nothing.",
    code: `const ThemeContext = createContext('light');

function DeepChild() {
  const theme = useContext(ThemeContext); // reads directly
  return <div className={theme}>Themed content</div>;
}
function MiddleLayer() {
  return <DeepChild />; // passes nothing
}
function TopLayer() {
  return <MiddleLayer />; // passes nothing
}

function App() {
  const [theme] = useState('light');
  return (
    <ThemeContext.Provider value={theme}>
      <TopLayer />
    </ThemeContext.Provider>
  );
}`,
  },

  internals: "createContext(defaultValue) creates a context object holding a Provider component and a default value used when no Provider is present above. When React renders a Provider, it registers `value` for that whole subtree. useContext, called inside any descendant, walks up the tree at render time to find the nearest matching Provider and subscribes that component to it — whenever the Provider's value prop changes (by reference), every component consuming that context via useContext re-renders, regardless of whether it's a direct child or twenty levels down, and regardless of whether components in between re-render too (React can skip re-rendering the components between the Provider and the consumer if nothing else about them changed). This 'notify everyone downstream, skip everyone in between' behavior is exactly why context isn't ideal for fast-changing values — every consumer, however many there are, re-renders on every value change.",

  realWorld: [
    "Theme (light/dark) accessible from any component without threading it through every layer.",
    "The currently logged-in user / auth state, read by a Navbar, a Profile page, and a settings panel alike.",
    "Locale or language selection for an internationalized app.",
    "App-wide configuration or feature flags that rarely change but are needed in many unrelated places."
  ],
  whenNotToUse: [
    "For a value only needed one or two components down — just pass it as a regular prop; context adds indirection for no benefit there.",
    "For state that changes very frequently (e.g. mouse position, a text input's live value) shared across many consumers — every consumer re-renders on every change.",
    "As a full replacement for real state management in a large app with lots of interdependent state — context has no built-in way to update only part of its value efficiently."
  ],
  whenToUse: [
    "A value genuinely needed by many components scattered at different depths in the tree.",
    "A value that changes rarely relative to how often the surrounding tree re-renders.",
    "Avoiding prop drilling through 4+ layers of components that don't use the value themselves."
  ],

  comparison: {
    title: 'Prop drilling vs context', color: 'var(--accent)', bg: 'var(--accent-dim)',
    body: "Passing a prop down one or two levels is completely normal React — don't reach for context there. It starts earning its keep around four or more levels deep, or when several separate branches of the tree all need the same value independently."
  },

  interview: [
    { q: 'What happens if useContext is called with no matching Provider above it in the tree?', a: "It silently returns the default value passed to createContext(defaultValue) — no error, no warning. This is a common source of quiet bugs when a Provider is accidentally left out or placed too low in the tree." },
    { q: 'Does every consumer of a context re-render when the Provider value changes, even ones far away?', a: "Yes — every component that calls useContext on that context re-renders whenever the value passed to the nearest Provider above it changes by reference, regardless of depth." },
    { q: "Why might putting an object literal directly as a Provider's value prop cause unnecessary re-renders?", a: "A new object literal is a new reference on every render of the parent, even if its contents are identical — every consumer sees 'the value changed' and re-renders. Memoizing the value with useMemo fixes this." },
    { q: 'Is context a replacement for a state management library like Redux?', a: "Not really — context is a plumbing mechanism for passing a value down the tree; it doesn't provide selectors, middleware, or fine-grained update control on its own. It's commonly paired with useReducer for simple cases, but larger apps with complex interdependent state often still reach for a dedicated library." },
  ],
  mistakes: [
    { bad: 'Forgetting to wrap the consuming components in the Provider.', fix: "Double-check the Provider actually wraps every component that calls useContext for it — otherwise they'll silently fall back to the default value." },
    { bad: 'Passing a brand-new object/array literal as the Provider value on every render.', fix: "Wrap the value in useMemo so its reference only changes when its actual contents change, preventing every consumer from re-rendering unnecessarily." },
    { bad: 'Using one giant context for everything in the app (theme, user, cart, settings, all together).', fix: "Split unrelated concerns into separate contexts — otherwise a change to any one of them re-renders every consumer of the whole bundle." },
    { bad: "Reaching for context immediately instead of just passing a prop one level down.", fix: "Use plain props for anything close by; save context for values genuinely needed across distant, unrelated parts of the tree." },
  ],

  demoLabel: 'theme-context.jsx',
};

export default function UseContextPage() {
  return <HookLayout content={content} WithoutDemo={WithoutContextDemo} WithDemo={WithContextDemo} />;
}
