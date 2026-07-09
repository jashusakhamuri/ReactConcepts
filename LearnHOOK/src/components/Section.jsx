// A titled block of explanation. Every hook page is built out of a stack
// of these, one per question (What is it? / Why do we need it? / etc).
export function Section({ title, children }) {
  return (
    <div className="section-block">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// A highlighted note box — used for "how this differs from useX" comparisons
// and for calling out internals that are easy to miss.
export function Callout({ title, color, bg, children }) {
  return (
    <div className="callout" style={{ '--callout-color': color, '--callout-bg': bg }}>
      <div className="callout-title">{title}</div>
      {children}
    </div>
  );
}

// Wraps a live, interactive demo in a little "editor tab" frame so it reads
// as "this code is actually running" rather than a static screenshot.
export function DemoCard({ label, children }) {
  return (
    <div className="demo-card">
      <div className="demo-head"><span className="demo-dot"></span><span>{label}</span></div>
      <div className="demo-body">{children}</div>
    </div>
  );
}
