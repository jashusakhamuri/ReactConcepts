import { useState } from 'react';

function countPrimes(limit) {
  let count = 0;
  for (let n = 2; n < limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) { if (n % d === 0) { isPrime = false; break; } }
    if (isPrime) count++;
  }
  return count;
}

// PROBLEM: countPrimes runs fresh on every single render, even the ones
// triggered by state that has nothing to do with the calculation.
export default function WithoutMemoDemo() {
  const [limit] = useState(30000);
  const [tick, setTick] = useState(0); // unrelated to the calculation

  const start = performance.now();
  const primes = countPrimes(limit); // ❌ recalculated every render
  const elapsed = (performance.now() - start).toFixed(2);
  console.log(`[without useMemo] recalculated from scratch — took ${elapsed}ms`);

  return (
    <div>
      <button className="btn" onClick={() => setTick(t => t + 1)}>Unrelated re-render ({tick})</button>
      <p className="stat">Primes below {limit.toLocaleString()}: <b>{primes}</b> — took <b>{elapsed}ms</b> this render</p>
      <p className="code-note">Click the button a few times — the console logs a fresh recalculation every single time.</p>
    </div>
  );
}
