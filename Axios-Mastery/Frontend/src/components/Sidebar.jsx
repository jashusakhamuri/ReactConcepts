import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/get", label: "GET", icon: "📥" },
  { to: "/post", label: "POST", icon: "📤" },
  { to: "/put", label: "PUT", icon: "✏️" },
  { to: "/delete", label: "DELETE", icon: "🗑️" },
  { to: "/instance", label: "Axios Instance", icon: "🔗" },
  { to: "/interceptors", label: "Interceptors", icon: "🛡️" },
  { to: "/loading", label: "Loading States", icon: "⏳" },
  { to: "/error-handling", label: "Error Handling", icon: "❌" },
  { to: "/crud-demo", label: "Live CRUD Demo", icon: "💻" },
  { to: "/interview", label: "Interview Qs", icon: "🎯" },
  { to: "/summary", label: "Summary", icon: "✅" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">⚡</span>
        <span>Axios Mastery</span>
      </div>
      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => "sidebar-link" + (isActive ? " active" : "")}
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
