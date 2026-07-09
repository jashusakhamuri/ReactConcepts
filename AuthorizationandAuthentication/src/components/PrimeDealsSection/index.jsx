import { useEffect, useState } from 'react'
import './index.css'
import { usePrime } from '../../context/PrimeContext'
import { primeDealsData } from '../../data/productsData'

// This models the classic "three states of an async fetch" pattern that
// almost every real API call needs, even though we don't have a real
// API here. We simulate the network delay with setTimeout so the
// loading view is actually visible instead of flashing for 1ms.
const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const PrimeDealsSection = () => {
  const { isPrime } = usePrime()
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    let timerId

    const fetchPrimeDealsSection = () => {
      setApiStatus(apiStatusConstants.loading)

      // setTimeout stands in for `await fetch(someUrl)`. In a real app
      // this callback would instead be the .then()/await result of an
      // actual network call, and failure would come from the response
      // not being `ok` (see LoginForm/index.jsx for that real pattern).
      timerId = setTimeout(() => {
        if (isPrime) {
          setApiStatus(apiStatusConstants.success)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      }, 1200)
    }

    fetchPrimeDealsSection()

    // Cleanup: if the user flips the toggle again (or navigates away)
    // before the 1200ms timer fires, we cancel the pending timeout.
    // Without this, a "stale" setApiStatus could fire after the
    // component no longer cares, which React will warn about.
    return () => clearTimeout(timerId)
  }, [isPrime])

  const renderLoadingView = () => (
    <div className="prime-deals-loading" data-testid="loader">
      <div className="prime-spinner" />
      <p className="prime-loading-text">Checking your Prime deals...</p>
    </div>
  )

  const renderSuccessView = () => (
    <div className="prime-deals-banner prime-deals-success">
      <div className="prime-deals-text">
        <p className="prime-deals-eyebrow">EXCLUSIVE PRIME DEALS</p>
        <h2 className="prime-deals-heading">
          Unlocked for you - up to 40% off, Prime-only
        </h2>
        <p className="prime-deals-subtext">
          Your Prime membership is active. Here's a preview of what's
          waiting below.
        </p>
      </div>
      <ul className="prime-deals-preview">
        {primeDealsData.slice(0, 3).map((deal) => (
          <li key={deal.id} className="prime-deals-preview-item">
            <img src={deal.imageUrl} alt={deal.title} />
          </li>
        ))}
      </ul>
    </div>
  )

  const renderFailureView = () => (
    <div className="prime-deals-banner prime-deals-failure">
      <div className="prime-deals-text">
        <p className="prime-deals-eyebrow">PRIME DEALS ARE WAITING</p>
        <h2 className="prime-deals-heading">Get Exclusive Deals</h2>
        <p className="prime-deals-subtext">
          Switch on Prime from the header to unlock member-only prices,
          early access and free delivery.
        </p>
      </div>
      <div className="prime-deals-lock">🔒</div>
    </div>
  )

  switch (apiStatus) {
    case apiStatusConstants.loading:
      return renderLoadingView()
    case apiStatusConstants.success:
      return renderSuccessView()
    case apiStatusConstants.failure:
      return renderFailureView()
    default:
      return null
  }
}

export default PrimeDealsSection

/*
CONCEPT NOTES
-------------
1. The Loading / Success / Failure pattern: almost every screen that
   depends on network data goes through exactly these 3 states, so many
   teams give each one a constant (apiStatusConstants) instead of raw
   strings - it avoids typos like 'sucess' silently breaking a
   comparison, and autocompletes nicely in editors.

2. useEffect with a dependency array of [isPrime]: the effect (starting
   the "fetch") re-runs every time isPrime changes, i.e. every time the
   Header toggle is flipped, so the section always reflects the CURRENT
   membership state instead of only checking once on first mount.

3. Why we return a cleanup function from useEffect: React calls it right
   before the effect runs again (or when the component unmounts). It's
   the standard place to cancel timers, intervals, or in-flight fetches
   started by the effect, preventing "setState on an unmounted / stale
   component" bugs.

4. A switch statement over an if/else chain reads more clearly once
   there are 3+ branches that all return JSX for the exact same variable
   - it's a stylistic choice, functionally identical to
   `if (apiStatus === '...') {...} else if ...`.
*/
