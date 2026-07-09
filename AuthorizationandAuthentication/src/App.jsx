import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Updated import
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import Cart from './components/Cart'
import GatekeeperComponent from './components/GatekeeperComponent';
import NotFound from './components/NotFound'
import { PrimeProvider } from './context/PrimeContext'
import { CartProvider } from './context/CartContext'


const App = () => (
  <PrimeProvider>
    <CartProvider>
      <BrowserRouter>
        <GatekeeperComponent>
          <Routes>
            <Route path='/LoginForm' element={<LoginForm />} />
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/cart' element={<Cart />} />

            <Route path='*' element={<NotFound />} />
          </Routes>

        </GatekeeperComponent>
      </BrowserRouter>
    </CartProvider>
  </PrimeProvider>
)
export default App

/*
CONCEPT NOTES
-------------
1. Provider nesting order: PrimeProvider wraps CartProvider wraps
   BrowserRouter. Order between PrimeProvider/CartProvider doesn't
   matter here since neither reads from the other, but BOTH must sit
   ABOVE BrowserRouter/Routes so that every page rendered by any <Route>
   (Home, Products, Cart, LoginForm...) is a descendant of both contexts
   and can call usePrime()/useCart(). If a provider was placed INSIDE a
   single <Route>, only that one page's subtree could use its context.

2. This is the ONLY file that changed structurally to support the new
   Prime toggle + Cart features - GatekeeperComponent, the <Routes> list
   and every path string are untouched, so the existing login/redirect
   behaviour keeps working exactly as it did before.

3. BrowserRouter uses the HTML5 History API under the hood, which is why
   URLs look like "/products" instead of "/#/products" (that "hash
   router" style is HashRouter, a different react-router-dom export not
   used here).
*/
