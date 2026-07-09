import Header from '../Header'
import './index.css'
import PrimeDealsSection from '../PrimeDealsSection'
import PrimeProductList from '../PrimeProductList'
import ProductList from '../ProductList'
import { usePrime } from '../../context/PrimeContext'

const Products = () => {
  const { isPrime } = usePrime()

  return (
    <>
      <Header />
      <div className="products-container">
        <h1 className="products-heading">Shop the Collection</h1>

        {/* Always visible - shows Loading, then either the "Exclusive
            Prime Deals" success view or the "Get Exclusive Deals"
            upsell, purely driven by the isPrime flag from context. */}
        <PrimeDealsSection />

        {/* Prime shoppers see BOTH the exclusive deals grid AND the
            regular catalogue below it - Prime ADDS a curated section on
            top of the normal shopping experience, it doesn't replace
            it. So PrimeProductList only renders when isPrime is true,
            while ProductList renders unconditionally either way. */}
        {isPrime && (
          <>
            <h2 className="products-subheading">Prime Exclusive Deals</h2>
            <PrimeProductList />
            <h2 className="products-subheading">More Products</h2>
          </>
        )}
        <ProductList />
      </div>
    </>
  )
}
export default Products

/*
CONCEPT NOTES
-------------
1. Short-circuit `&&` for ADDITIVE rendering vs ternary for EXCLUSIVE
   rendering: earlier this file used `isPrime ? <PrimeProductList/> :
   <ProductList/>` - a ternary, which only ever shows ONE of two things.
   That was wrong for this feature: a Prime member should see the
   exclusive deals grid PLUS the full regular catalogue below it, not
   the regular catalogue swapped out. So the exclusive grid is now
   `{isPrime && <PrimeProductList/>}` (renders only when true, renders
   nothing - not even an empty element - when false), and
   `<ProductList/>` sits outside that condition entirely so it always
   renders regardless of isPrime. Reach for `&&` when a thing should
   render "on top of" the rest of the page; reach for a ternary only
   when two options are genuinely mutually exclusive.

2. Products.jsx itself holds almost no logic - it reads one flag from
   context and decides which two already-built components to show. This
   is intentional: the page component's job is "layout + decisions",
   while the actual list-rendering/data logic lives inside ProductList,
   PrimeProductList and PrimeDealsSection. Keeping that split makes each
   file small enough to reason about on its own.

3. Header is rendered fresh here (as it is on Home and Cart) rather than
   Products/Home/Cart being nested INSIDE a shared layout that renders
   Header once. Both approaches are valid in React Router; this project
   uses the "repeat Header per page" approach that was already set up in
   the original code, so this file follows that same convention instead
   of introducing a different pattern.
*/
