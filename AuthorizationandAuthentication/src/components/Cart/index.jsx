import Header from '../Header'
import './index.css'
import { useCart } from '../../context/CartContext'

const Cart = () => {
  const {
    cartList,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
    removeAllCartItems,
    cartTotal,
  } = useCart()

  const isCartEmpty = cartList.length === 0

  // Extracted as its own function (not a separate file) since it's only
  // ever used here and is simple enough not to need its own component -
  // unlike ProductCard, which is genuinely shared across two lists.
  const renderEmptyView = () => (
    <div className="cart-container cart-empty">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-img.png"
        alt="cart"
        className="cart-img"
      />
      <p className="cart-empty-text">Your cart is empty</p>
      <p className="cart-empty-subtext">
        Looks like you haven't added anything yet. Head back to Products
        to find something you'll love.
      </p>
    </div>
  )

  const renderCartItems = () => (
    <div className="cart-container">
      <div className="cart-header-row">
        <h1 className="cart-heading">My Cart ({cartList.length})</h1>
        <button
          type="button"
          className="remove-all-btn"
          onClick={removeAllCartItems}
        >
          Remove All
        </button>
      </div>

      <ul className="cart-items-list">
        {cartList.map((item) => (
          <li className="cart-item" key={item.id}>
            <img
              src={item.imageUrl}
              alt={item.title}
              className="cart-item-img"
            />
            <div className="cart-item-details">
              <p className="cart-item-title">{item.title}</p>
              <p className="cart-item-brand">{item.brand}</p>
            </div>

            <div className="quantity-controls">
              <button
                type="button"
                className="quantity-btn"
                onClick={() => decrementCartItemQuantity(item.id)}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="quantity-value">{item.quantity}</span>
              <button
                type="button"
                className="quantity-btn"
                onClick={() => incrementCartItemQuantity(item.id)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <p className="cart-item-price">
              ₹{item.price * item.quantity}
            </p>

            <button
              type="button"
              className="cart-item-remove"
              onClick={() => removeCartItem(item.id)}
              aria-label="Remove item"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <p className="cart-summary-label">Order Total</p>
        <p className="cart-summary-value">₹{cartTotal}</p>
      </div>
      <button type="button" className="checkout-btn">
        Checkout
      </button>
    </div>
  )

  return (
    <>
      <Header />
      {isCartEmpty ? renderEmptyView() : renderCartItems()}
    </>
  )
}

export default Cart

/*
CONCEPT NOTES
-------------
1. Cart no longer holds its own useState for items - it reads cartList
   (and the functions that change it) straight from CartContext via
   useCart(). This is what lets "Add to Cart" clicked inside a
   ProductCard, on a completely different page/route, show up here: both
   sides are reading/writing the SAME context state, not two copies.

2. Two render functions (renderEmptyView / renderCartItems) instead of
   one big return with nested ternaries - once JSX gets this long,
   splitting into named functions keeps each block readable and gives
   each state a self-documenting name, similar to the
   render<Loading/Success/Failure>View pattern in PrimeDealsSection.

3. Inline arrow functions in onClick, e.g.
   `onClick={() => decrementCartItemQuantity(item.id)}` - we need this
   wrapper (instead of `onClick={decrementCartItemQuantity}`) because we
   have to PASS an argument (item.id). Without the wrapper, React would
   call the function immediately during render (with a click event as
   its argument) instead of waiting for an actual click.

4. cartTotal is NOT stored in state - it's calculated inside
   CartContext with .reduce() every time cartList changes, so it can
   never drift out of sync with the actual items (see CartContext notes
   for more on derived state).
*/
