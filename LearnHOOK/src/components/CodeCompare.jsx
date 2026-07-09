// Shows two real code snippets side by side: the naive/broken approach
// (without the hook) and the fixed approach (with the hook). Text is passed
// as plain strings so React escapes it automatically — safe to include
// <, >, {, } characters from real JSX/code in here.
export default function CodeCompare({ badLabel = '✕ without the hook', badCode, goodLabel = '✓ with the hook', goodCode, note }) {
  return (
    <div>
      <div className="code-compare">
        <div className="code-block bad">
          <div className="code-label">{badLabel}</div>
          <pre><code>{badCode}</code></pre>
        </div>
        <div className="code-block good">
          <div className="code-label">{goodLabel}</div>
          <pre><code>{goodCode}</code></pre>
        </div>
      </div>
      {note && <p className="code-note">{note}</p>}
    </div>
  );
}
