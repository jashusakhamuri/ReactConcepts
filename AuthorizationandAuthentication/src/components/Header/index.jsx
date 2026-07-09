import { Link } from 'react-router-dom'
import './index.css'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { usePrime } from '../../context/PrimeContext'
import { useCart } from '../../context/CartContext'

const Header = () => {
  const navigate = useNavigate()
  const { isPrime, togglePrime } = usePrime()
  const { cartItemsCount } = useCart()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/LoginForm')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <img
          className="website-logo"
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
          alt="website logo"
        />
        <ul className="nav-menu">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className="nav-link">
              Products
            </Link>
          </li>
          <li>
            <Link to="/cart" className="nav-link cart-link">
              Cart
              {cartItemsCount > 0 && (
                <span className="cart-badge">{cartItemsCount}</span>
              )}
            </Link>
          </li>
        </ul>

        {/* Prime / Non-Prime toggle. This is purely a visual switch on
            top of togglePrime() from PrimeContext - flipping it updates
            isPrime for the ENTIRE app (Header label + Products page),
            because both read from the same context. */}
        <button
          type="button"
          className={`prime-toggle ${isPrime ? 'prime-toggle-on' : ''}`}
          onClick={togglePrime}
          aria-pressed={isPrime}
          aria-label="Toggle Prime membership view"
        >
          <span className="prime-toggle-track">
            <span className="prime-toggle-thumb" />
          </span>
          <span className="prime-toggle-label">
            {isPrime ? 'PRIME' : 'NON-PRIME'}
          </span>
        </button>

        <button
          type="button"
          className="logout-desktop-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
        <button type="button" className="logout-mobile-btn">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
            alt="logout icon"
            className="logout-icon"
          />
        </button>
      </div>
    </nav>
  )
}
export default Header

/*
CONCEPT NOTES
-------------
1. useContext consumption via custom hooks: usePrime() and useCart() pull
   shared state (isPrime, cartItemsCount) into Header without any prop
   being passed in from App or GatekeeperComponent. Header is rendered
   independently inside Home, Products and Cart, and all three instances
   stay in sync automatically because they all read from the same
   Context.Provider higher up in App.jsx.

2. Controlled toggle pattern: the button doesn't hold its own local
   "on/off" useState. It's a "dumb"/presentational control - it only
   calls togglePrime() and reads isPrime to decide how to render itself
   (className, aria-pressed, label text). Single source of truth stays
   in PrimeContext, so Header can never get out of sync with Products.

3. aria-pressed on the toggle button: this is an accessibility (a11y)
   attribute that tells screen readers this button behaves like an
   on/off switch, not a normal action button.

4. Conditional badge rendering: `{cartItemsCount > 0 && <span>...}` is
   the standard React "short-circuit" pattern - if the left side of &&
   is falsy (0), React renders nothing; only when it's truthy does the
   right-hand JSX get rendered. This is how the cart count badge stays
   hidden on an empty cart instead of showing a "0".
*/
