import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/not-found-blog-img.png"
      alt="not-found"
      className="not-found-img"
    />
  </div>
)

export default NotFound

/*
CONCEPT NOTES
-------------
1. This component is wired up in App.jsx as `<Route path="*" ...>`. The
   `*` is a WILDCARD path in react-router-dom - it matches any URL that
   didn't match one of the routes listed ABOVE it ('/LoginForm', '/',
   '/products', '/cart'). Route order matters: react-router checks them
   top to bottom and the wildcard is deliberately placed last so it only
   catches leftovers, not everything.

2. No Header here on purpose - a 404 page intentionally looks
   different/minimal so it's visually obvious something went wrong,
   rather than looking like a normal page with a broken middle.
*/
