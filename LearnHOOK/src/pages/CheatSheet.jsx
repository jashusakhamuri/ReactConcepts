const rows = [
  ['useState', 'Hold & update one value', '[value, setValue]', 'Yes, on setValue', 'Counters, toggles, form fields', 'useReducer — once updates get complex'],
  ['useEffect', 'Sync with the outside world, after paint', 'nothing (optional cleanup fn)', 'No directly (can call setters inside)', 'Fetching data, subscriptions, timers', 'useLayoutEffect — when timing before paint matters'],
  ['useRef', 'Persist a mutable value / access DOM', '{ current: value }', 'Never', 'DOM refs, instance vars, previous values', 'useState — when the value should appear in the UI'],
  ['useReducer', 'Manage complex state via named actions', '[state, dispatch]', 'Yes, on dispatch', 'Multi-action state, carts, state machines', 'useState — for one simple independent value'],
  ['useContext', 'Read a value from a Provider above', 'the context value', 'Yes, when Provider value changes', 'Theme, auth/user, locale', 'Prop drilling — fine for 1-2 levels deep'],
  ['useMemo', 'Cache a computed value', 'the memoized value', "No — it's a caching optimization", 'Expensive calculations, stable references', 'useCallback — when caching a function, not a value'],
  ['useCallback', 'Cache a function reference', 'the memoized function', "No — it's a caching optimization", 'Stable handlers for memoized children', 'useMemo — when caching a value, not a function'],
  ['useLayoutEffect', 'Sync with DOM before paint', 'nothing (optional cleanup fn)', 'No directly (can call setters inside)', 'Measuring layout, flicker-free adjustments', 'useEffect — the safe default; use this only to fix a real flicker'],
];

export default function CheatSheet() {
  return (
    <div>
      <div className="eyebrow">Quick reference</div>
      <h1 className="page-title">Cheat sheet</h1>
      <p className="tagline">
        All eight hooks side by side: what each is for, what it hands back, whether it triggers
        a re-render on its own, and — the part people usually search for — which hook people
        confuse it with and when to switch.
      </p>
      <div className="cheat-wrap">
        <table className="cheat">
          <thead>
            <tr>
              <th>Hook</th><th>Purpose</th><th>Returns</th><th>Triggers re-render?</th>
              <th>Reach for it when…</th><th>Confused with / switch to</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => <td key={j} className={j === 0 ? 'hookname' : ''}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-block" style={{ marginTop: 30 }}>
        <h2>The three "which one do I pick" decisions</h2>
        <ul className="clean">
          <li><b>useState vs useReducer</b> — useState says "here's the new value"; useReducer says "here's what happened, you figure out the new value." Start with useState. Once you have 3+ useState calls that always update together, or update logic that needs its own explanation, switch to useReducer.</li>
          <li><b>useEffect vs useLayoutEffect</b> — both run side effects after React updates the DOM. useEffect does it asynchronously after the browser paints (default, doesn't block anything). useLayoutEffect does it synchronously before paint (blocks painting, but guarantees no visual flicker). Default to useEffect; only switch when you can point to an actual flicker.</li>
          <li><b>useMemo vs useCallback</b> — identical caching mechanism, different cargo. useMemo(fn, deps) caches what fn <i>returns</i>. useCallback(fn, deps) caches fn <i>itself</i>. In fact useCallback(fn, deps) is just sugar for useMemo(() =&gt; fn, deps).</li>
        </ul>
      </div>
    </div>
  );
}
