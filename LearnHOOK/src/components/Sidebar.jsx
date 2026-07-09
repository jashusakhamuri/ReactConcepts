import { NavLink } from 'react-router-dom';

export const hookRoutes = [
  { path: '/use-state', number: 1, title: 'useState' },
  { path: '/use-effect', number: 2, title: 'useEffect' },
  { path: '/use-ref', number: 3, title: 'useRef' },
  { path: '/use-reducer', number: 4, title: 'useReducer' },
  { path: '/use-context', number: 5, title: 'useContext' },
  { path: '/use-memo', number: 6, title: 'useMemo' },
  { path: '/use-callback', number: 7, title: 'useCallback' },
  { path: '/use-layout-effect', number: 8, title: 'useLayoutEffect' },
];

export default function Sidebar() {
  return (
    <div className="sidebar">
      <NavLink to="/" className="brand" style={{ textDecoration: 'none' }}>
        learn<span>HOOK</span>
      </NavLink>
      <div className="brand-sub"> learn by breaking things first</div>

      <NavLink to="/" end className={({ isActive }) => 'nav-item sidebar-home' + (isActive ? ' active' : '')}>
        <span className="nav-num">•</span>
        <span className="nav-code">Home</span>
      </NavLink>

      <div className="nav-group-label">The eight hooks</div>
      {hookRoutes.map(h => (
        <NavLink key={h.path} to={h.path} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <span className="nav-num">{String(h.number).padStart(2, '0')}</span>
          <span className="nav-code">{h.title}</span>
        </NavLink>
      ))}

      <NavLink to="/cheat-sheet" className={({ isActive }) => 'nav-cheat' + (isActive ? ' active' : '')}>
        <span>≡</span><span>Cheat sheet</span>
      </NavLink>

      <div className="sidebar-spacer" />
    </div>
  );
}
