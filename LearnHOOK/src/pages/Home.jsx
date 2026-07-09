import { Link } from 'react-router-dom';
import { hookRoutes } from '../components/Sidebar.jsx';

const taglines = {
  useState: "Give a component memory that survives between renders.",
  useEffect: "Sync your component with the outside world — after paint.",
  useRef: "A mutable box that never causes a re-render, plus real DOM access.",
  useReducer: "useState's bigger sibling, for state that changes via actions.",
  useContext: "Read a value from above in the tree without prop drilling.",
  useMemo: "Cache an expensive calculation between renders.",
  useCallback: "Cache a function's identity between renders.",
  useLayoutEffect: "Sync with the DOM before the browser paints, not after.",
};

export default function Home() {
  return (
    <div>
      <div className="eyebrow">LearnHOOK</div>
      <h1 className="page-title">React hooks, explained properly</h1>
      <p className="tagline">
        Every hook here gets the same treatment: what it is, why it exists, the actual problem
        you hit without it, the fix, how it works under the hood, when to use it, when not to,
        interview questions, common mistakes — and two real running demos side by side, one
        broken without the hook and one fixed with it. Pick a hook from the sidebar, or jump in below.
      </p>

      <div className="home-grid">
        {hookRoutes.map(h => (
          <Link key={h.path} to={h.path} className="home-card">
            <div className="hc-num">Hook {String(h.number).padStart(2, '0')}</div>
            <div className="hc-title">{h.title}</div>
            <div className="hc-tag">{taglines[h.title]}</div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 26 }}>
        <Link to="/cheat-sheet" className="btn primary">Open the cheat sheet →</Link>
      </div>
    </div>
  );
}
