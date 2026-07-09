// One common mistake: what people write (bad) and what fixes it.
export function MistakeItem({ bad, fix }) {
  return (
    <div className="mistake-item">
      <div className="m-bad"><b>Mistake</b>{bad}</div>
      <div className="m-fix"><b>Fix</b>{fix}</div>
    </div>
  );
}

// One interview question + a real, usable answer (not just a one-liner).
export function QAItem({ q, a }) {
  return (
    <div className="qa-item">
      <div className="q">{q}</div>
      <div className="a">{a}</div>
    </div>
  );
}
