import './index.css'
import ProductCard from '../ProductCard'
import { regularProductsData } from '../../data/productsData'

// This is the "normal" catalogue - always the same regardless of the
// Prime toggle. It only exists as its own component (instead of being
// written directly inside Products/index.jsx) so that Products.jsx stays
// a simple layout/decision file: "which list do I show right now?"
// rather than also owning the markup for every product card.
const ProductList = () => (
  <ul className="product-list">
    {regularProductsData.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </ul>
)

export default ProductList

/*
CONCEPT NOTES
-------------
1. .map() over the data array is the standard way React renders a list:
   for every object in regularProductsData we return one <ProductCard/>.
   React needs each returned element to have a unique "key" prop
   (key={product.id}) so that when the list re-renders (e.g. cart count
   changes elsewhere), React can match old and new list items correctly
   instead of re-creating every single card from scratch.

2. This component takes NO props - it's a "leaf" that only knows about
   the static regularProductsData. If tomorrow this data came from a
   real API instead, only this file (and PrimeProductList) would need a
   useEffect + fetch added; Products.jsx and ProductCard wouldn't change
   at all. That's the benefit of keeping data-fetching close to where
   the data is used, not scattered at the top of the app.
*/
