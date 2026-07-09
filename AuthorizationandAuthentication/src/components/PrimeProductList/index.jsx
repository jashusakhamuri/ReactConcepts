import './index.css'
import ProductCard from '../ProductCard'
import { primeDealsData } from '../../data/productsData'

// Structurally identical to ProductList - the only real difference is
// WHICH array it reads (primeDealsData) and that it tells ProductCard
// to render with the gold "Prime" treatment via isPrimeDeal.
const PrimeProductList = () => (
  <ul className="product-list prime-product-list">
    {primeDealsData.map((product) => (
      <ProductCard key={product.id} product={product} isPrimeDeal />
    ))}
  </ul>
)

export default PrimeProductList

/*
CONCEPT NOTES
-------------
1. We reused the ".product-list" class from ProductList's stylesheet
   (imported via ProductList/index.css being loaded elsewhere) and just
   add ".prime-product-list" for the few things that differ - this is
   the same "shared base + modifier class" idea used on ProductCard
   (.product-card vs .product-card-prime).

2. `isPrimeDeal` here is written as a shorthand boolean prop -
   `<ProductCard isPrimeDeal />` is exactly equivalent to
   `<ProductCard isPrimeDeal={true} />` in JSX. Omitting the value
   defaults it to true, which is a common convention for boolean flags.

3. This component is only ever rendered by Products.jsx when isPrime is
   true (see the conditional there) - it doesn't check isPrime itself.
   Keeping that decision in ONE place (Products.jsx) avoids the bug
   where two different components disagree about whether Prime deals
   should currently be visible.
*/
