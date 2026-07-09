import { useState, useMemo } from 'react';

function countPrimes(limit) {
  let count = 0;
  for (let n = 2; n < limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) { if (n % d === 0) { isPrime = false; break; } }
    if (isPrime) count++;
  }
  return count;
}

// SOLUTION: useMemo caches the result and only recalculates when `limit`
// (its dependency) actually changes. Renders caused by anything else reuse
// the cached value instead of redoing the work.
export default function WithMemoDemo() {
  const [limit] = useState(30000);
  const [tick, setTick] = useState(0);

  const start = performance.now();
  const primes = useMemo(() => {
    console.log('[with useMemo] actually recalculating — limit changed (or this is the first render)');
    return countPrimes(limit);
  }, [limit]);
  const elapsed = (performance.now() - start).toFixed(2);

  return (
    <div>
      <button className="btn primary" onClick={() => setTick(t => t + 1)}>Unrelated re-render ({tick})</button>
      <p className="stat">Primes below {limit.toLocaleString()}: <b>{primes}</b> — took <b>{elapsed}ms</b> this render</p>
      <p className="code-note">Click the button several times — the console only logs "actually recalculating" once, on the first render.</p>
    </div>
  );
}
