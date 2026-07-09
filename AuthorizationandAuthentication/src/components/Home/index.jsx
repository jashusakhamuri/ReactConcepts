import Header from '../Header'
import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-heading">Clothes That Get YOU Noticed</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
          alt="dresses to be noticed"
          className="home-mobile-img"
        />
        <p className="home-description">
          Fashion is part of the daily air and it does not quite help that it
          changes all the time. Clothes have always been a marker of the era and
          we are in a revolution. Your fashion makes you been seen and heard
          that way you are. So, celebrate the seasons new and exciting fashion
          in your own way.
        </p>
        <button type="button" className="shop-now-button">
          Shop Now
        </button>
      </div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
        alt="dresses to be noticed"
        className="home-desktop-img"
      />
    </div>
  </>
)

export default Home

/*
CONCEPT NOTES
-------------
1. `const Home = () => ( ... )` is an ARROW FUNCTION component with an
   IMPLICIT RETURN. Because there's no `{ }` curly-brace body, whatever
   comes right after `=>` is automatically returned - we don't have to
   write `return (...)` explicitly. The parentheses `( ... )` around the
   JSX aren't required by React, they're a JS convention so a
   multi-line expression after `=>` reads cleanly instead of the parser
   getting confused by the line break.

2. `<> ... </>` is a REACT FRAGMENT (shorthand for
   <React.Fragment> ... </React.Fragment>). A component must return a
   SINGLE root element/node - Home needs to return both <Header/> and a
   <div>, so without a Fragment we'd be forced to wrap them in an extra
   real DOM element (like an unnecessary outer <div>) just to satisfy
   that rule. The Fragment groups them without adding any actual node to
   the rendered HTML.

3. Header is imported and rendered at the top of Home (and of Products
   and Cart too) rather than being placed once in App.jsx around
   <Routes>. This repeats one import per page, but it means each page
   fully controls whether/where Header appears - useful here because,
   for example, LoginForm and NotFound deliberately do NOT show Header.

4. './index.css' - importing a CSS file directly into a JS/JSX file only
   works because this project's build tool (Vite/CRA's webpack) is
   configured to understand CSS imports; the bundler pulls index.css
   into the final stylesheet whenever Home.jsx is included in the app,
   scoping is by convention (className names), not automatic - so class
   names like "home-container" must stay unique across the app to avoid
   collisions.
*/
