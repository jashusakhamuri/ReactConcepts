import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Cookies from 'js-cookie'


const GatekeeperComponent = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {

        // Get JWT token from cookies
        const jwtToken = Cookies.get('jwt_token');

        // Check if user is logged in
        const isLoggedIn = !!jwtToken;

        const publicRoutes = ['/LoginForm']; // Anyone can access
        const protectedRoutes = ['/products', '/cart', '/']; // Need login

        const currentPath = location.pathname;
        console.log(currentPath, "THis is GateKEpper")

        if (publicRoutes.includes(currentPath) && isLoggedIn) {
            // If accessing public route but logged in → go to products
            navigate('/products', { replace: true });
        } else if (protectedRoutes.includes(currentPath) && !isLoggedIn) {
            // If accessing protected route but not logged in → go to login
            navigate('/LoginForm', { replace: true });
        }
    }, [navigate, location.pathname]);

    return <>{children}</>; // Only show content if authenticated
};
export default GatekeeperComponent;
/*
User requests: /products
↓
BrowserRouter receives request
↓
Routes component renders
↓
React Router checks each Route:
   - "/LoginForm"? no
   - "/"? no  
   - "/products"? yes! ✅
↓
<Products/> component renders
↓
useLocation() gets pathname: "/products"
↓
GateKeeperComponent useEffect runs
↓
Checks: "Is /products protected AND user not logged in?"
↓
If yes → redirect to /LoginForm
If no → show <Products/> component

*/

/*
CONCEPT NOTES
-------------
1. This is a "wrapper"/"higher-order" component: in App.jsx it's used as
   <GatekeeperComponent><Routes>...</Routes></GatekeeperComponent>. Its
   whole job is to sit ABOVE the routes and run one check on every
   navigation, then render `{children}` (whatever was passed between its
   own tags) unchanged. It never needs to know WHAT children are - that's
   what makes it reusable as a generic route guard.

2. `!!jwtToken` - the double-NOT is a common shorthand to force any value
   into a real boolean. Cookies.get() returns either a string (token
   found) or undefined (not found); `!!undefined` -> false and
   `!!"some.jwt.string"` -> true, giving us a clean true/false instead of
   a truthy/falsy string-or-undefined to compare.

3. Why the check lives inside useEffect instead of running directly in
   the component body: navigate() causes a side-effect (changing the
   URL, which is not part of "calculating what to render"). React's
   rules say side effects belong in useEffect, not in the render body -
   calling navigate() directly while rendering can trigger "Cannot
   update a component while rendering a different component" warnings/
   render loops.

4. The dependency array `[navigate, location.pathname]` means this
   effect re-runs every time the URL changes (location.pathname) - which
   is exactly when we need to re-check "is this new page protected?".
   `navigate` is included because it's a value pulled from a hook
   (useNavigate) and the lint rule "exhaustive-deps" expects every
   outside value used inside the effect to be listed, even though in
   practice `navigate` itself doesn't change between renders.

5. This component currently protects '/products', '/cart' and '/' by
   listing them in `protectedRoutes`. If a new protected page is added
   later (e.g. a future '/orders' route), it must be added to that array
   or it will be treated as public by default - this is a manual list,
   not something react-router infers automatically.
*/
