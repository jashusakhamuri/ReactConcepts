// Renders a hook's syntax broken into labeled parts, e.g.
// const [state, setState] = useState(initialValue)
//        ^^^^^  ^^^^^^^^              ^^^^^^^^^^^^
// Each labeled part gets a small caption underneath explaining what it is.
export default function Signature({ parts }) {
  return (
    <div className="sig-card">
      <div className="sig-row">
        {parts.map((p, i) =>
          p.label ? (
            <div className="sig-part" key={i} style={{ '--part-color': p.color || 'var(--primary)' }}>
              <span className="sig-code">{p.text}</span>
              <span className="sig-label">{p.label}</span>
            </div>
          ) : (
            <span className="sig-punct" key={i}>{p.text}</span>
          )
        )}
      </div>
    </div>
  );
}
