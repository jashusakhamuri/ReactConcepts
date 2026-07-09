import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

const CartProvider = ({ children }) => {
  // Every cart item looks like: {id, title, imageUrl, price, quantity}
  // Kept as an array (not an object keyed by id) because it's small and
  // arrays are simpler to .map() over when rendering the list.
  const [cartList, setCartList] = useState([])

  const addCartItem = (product) => {
    setCartList((prevList) => {
      const existingItem = prevList.find((item) => item.id === product.id)

      if (existingItem) {
        // Already in the cart -> just bump the quantity instead of
        // pushing a duplicate row. We map + spread to build a brand
        // new array rather than mutating prevList directly, because
        // React needs a new reference to know something changed.
        return prevList.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      // Not in the cart yet -> add it with quantity 1.
      return [...prevList, { ...product, quantity: 1 }]
    })
  }

  const removeCartItem = (id) => {
    setCartList((prevList) => prevList.filter((item) => item.id !== id))
  }

  const incrementCartItemQuantity = (id) => {
    setCartList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decrementCartItemQuantity = (id) => {
    setCartList((prevList) => {
      const item = prevList.find((each) => each.id === id)
      // If quantity is already 1, decrementing further should remove the
      // item entirely (matches how most shopping carts behave).
      if (item && item.quantity === 1) {
        return prevList.filter((each) => each.id !== id)
      }
      return prevList.map((each) =>
        each.id === id ? { ...each, quantity: each.quantity - 1 } : each
      )
    })
  }

  const removeAllCartItems = () => {
    setCartList([])
  }

  const cartItemsCount = cartList.length
  const cartTotal = cartList.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeAllCartItems,
        cartItemsCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

const useCart = () => useContext(CartContext)

export { CartProvider, useCart }

/*
CONCEPT NOTES - Immutability & derived state
---------------------------------------------
Notice every updater function (addCartItem, removeCartItem, etc.) builds
a brand NEW array (via .map/.filter/spread) instead of doing something
like `cartList.push(product)` or `item.quantity++`. This is a core React
rule: state is treated as immutable. React decides whether to re-render
by comparing the OLD reference to the NEW one - if we mutate the same
array in place, React sees the same reference and may skip the render,
so the UI silently goes stale.

cartItemsCount and cartTotal are "derived state" - we don't store them
in useState at all. They're calculated fresh from cartList on every
render with Array.reduce(). This avoids an entire class of bugs where
two pieces of state (the list, and a separately-stored total) drift out
of sync because one update forgot to touch the other. Rule of thumb: if
a value CAN be calculated from existing state, don't duplicate it in a
new useState.
*/
