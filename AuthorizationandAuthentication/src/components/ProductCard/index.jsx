import './index.css'
import { useCart } from '../../context/CartContext'

// isPrimeDeal just switches on a gold-accented visual treatment + shows
// a strikethrough "originalPrice" - the card's DATA and BEHAVIOUR (add
// to cart) stay identical either way. This is why one component serves
// both ProductList and PrimeProductList instead of writing two nearly
// duplicate cards.
const ProductCard = ({ product, isPrimeDeal }) => {
  const { addCartItem } = useCart()
  const { title, brand, price, originalPrice, rating, imageUrl } = product

  const onClickAddToCart = () => {
     (product)
  }

  return (
    <li className={`product-card ${isPrimeDeal ? 'product-card-prime' : ''}`}>
      {isPrimeDeal && <p className="prime-ribbon">PRIME DEAL</p>}
      <div className="product-card-img-wrapper">
        <img src={imageUrl} alt={title} className="product-card-img" />
      </div>
      <div className="product-card-body">
        <p className="product-card-brand">{brand}</p>
        <h3 className="product-card-title">{title}</h3>
        <div className="product-card-rating">
          <span className="rating-star">★</span>
          <span>{rating}</span>
        </div>
        <div className="product-card-price-row">
          <p className="product-card-price">₹{price}</p>
          {originalPrice && (
            <p className="product-card-original-price">₹{originalPrice}</p>
          )}
        </div>
        <button
          type="button"
          className="add-to-cart-btn"
          onClick={onClickAddToCart}
        >
          ADD TO CART
        </button>
      </div>
    </li>
  )
}

export default ProductCard

/*
CONCEPT NOTES
-------------
1. Component composition: rather than ProductList and PrimeProductList
   each containing their own <li>...</li> markup, they both render
   <ProductCard product={item} isPrimeDeal /> and hand off the visual
   details to this one file. If we ever need to change what a card
   looks like (e.g. add a "wishlist" heart icon), we change it once here
   and both lists update.

2. Destructuring props in the function signature -
   ({ product, isPrimeDeal }) - is the same idea as destructuring any
   object; it saves writing `props.product` repeatedly and documents,
   right at the top of the component, exactly what inputs it expects.

3. addCartItem comes from useCart() (Context), so this card never needs
   to know WHERE the cart state lives or how Cart.jsx renders it - it
   just calls a function. This separation (card only "sends an action",
   Cart component "owns and displays the result") keeps each file doing
   one job.
*/
