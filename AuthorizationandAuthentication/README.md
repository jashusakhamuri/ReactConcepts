# NxtTrendz Clone — Prime Deals Edition

An e-commerce style React app: authentication-gated routes, a product
catalogue, a Prime/Non-Prime membership toggle that changes what the
Products page shows, and a working shopping cart. This README documents
**every concept used in the code** and *why* it was used, not just what
the app does — treat it as a study guide as much as a project readme.

---

## 1. Tech stack & libraries

| Library | Used for | Notes |
|---|---|---|
| `react` | Component model, hooks | Functional components only (no class components anywhere) |
| `react-router-dom` (v6) | Client-side routing | `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useLocation` |
| `js-cookie` | Reading/writing the `jwt_token` cookie | Used for "is the user logged in" checks and persisting login across refreshes |

No new libraries were installed for the Prime toggle or the Cart — both
are built with **React's built-in Context API** (`createContext`,
`useContext`) plus `useState`. This was a deliberate choice: Redux,
Zustand, Recoil etc. all solve the same problem (sharing state across
components that aren't directly related) but add a dependency and some
boilerplate that isn't justified for two smallish pieces of shared
state. Context is the "reach for this first" tool in React for exactly
this kind of case; you'd reach for something heavier only once state
gets large, is touched from many unrelated places, or needs
middleware (logging, undo/redo, async orchestration).

---

## 2. Folder structure

```
src/
  App.jsx                       — routes + top-level providers
  index.css                     — global reset + font + white background theme
  context/
    PrimeContext.jsx             — isPrime flag + togglePrime()
    CartContext.jsx              — cartList + add/remove/increment/decrement
  data/
    productsData.js              — dummy "API response" arrays (regular + prime)
  components/
    Header/                      — nav + Prime toggle + cart badge
    Home/                        — landing page
    Products/                    — decides which product list + banner to show
    PrimeDealsSection/           — Loading / Success / Failure banner
    ProductList/                 — regular product grid
    PrimeProductList/            — Prime-only product grid
    ProductCard/                 — single card, shared by both grids
    Cart/                        — cart items, quantities, total, empty state
    LoginForm/                   — auth form, calls a login API
    GatekeeperComponent/         — route guard, wraps <Routes>
    NotFound/                    — 404 page
```

Each component folder holds its own `index.jsx` + `index.css`. This is
the "colocation" convention: the styles that belong to a component live
right next to it instead of in one giant shared stylesheet, which makes
it obvious what CSS is safe to delete when a component is deleted.

---

## 3. Concepts, one at a time

### 3.1 Functional components + implicit return
Every component in this project is written as
`const Name = (props) => ( JSX )`. The arrow function's body is the JSX
directly (no `{ return ... }`), which is shorter but only works when the
component doesn't need to run any logic *before* returning. Components
that DO need logic first (Cart, PrimeDealsSection, LoginForm,
GatekeeperComponent) use the `{ ... return (...) }` form instead.

### 3.2 React Fragments (`<> </>`)
A component can only return **one** root node. `Home`, `Products`, and
`Cart` all need to render `<Header/>` *and* a `<div>` — wrapping them in
`<> </>` (shorthand for `<React.Fragment>`) satisfies React's rule
without adding a meaningless extra `<div>` to the actual HTML output.

### 3.3 Hooks used and what each one is for
- **`useState`** — local, component-owned state that changes over time
  and should trigger a re-render when it changes (`isPrime`, `cartList`,
  `userName`, `password`, `apiStatus`, etc).
- **`useEffect`** — runs *side effects* (things that reach outside of
  "calculate what to render"): redirecting the user
  (`GatekeeperComponent`), starting a simulated network request
  (`PrimeDealsSection`). Every `useEffect` here has a **dependency
  array** (the `[...]` second argument) that tells React exactly when to
  re-run it, and the ones that start timers return a **cleanup
  function** to cancel a pending timer if the component re-runs the
  effect or unmounts before it fires.
- **`useContext`** (wrapped in custom hooks `usePrime()` / `useCart()`)
  — reads shared state from a Context Provider higher up the tree,
  without prop drilling.
- **`useNavigate`** / **`useLocation`** (from react-router-dom) —
  imperative navigation (`navigate('/products')`) and reading the
  current URL (`location.pathname`) respectively.

### 3.4 Context API (`PrimeContext`, `CartContext`)
**The problem:** the Prime toggle lives in the Header, but the Products
page (several routes away) needs to know its value, and product cards
(nested two levels deep inside Products) need to be able to add
themselves to a cart that's displayed on a *different page entirely*.
Passing these as props would mean threading them through every
intermediate component whether or not that component cares.

**The fix:** `createContext()` creates a channel;
`<XContext.Provider value={...}>` broadcasts a value to every
descendant; `useContext(XContext)` lets any descendant, at any depth,
read that value. Both contexts are set up in `App.jsx`, wrapping
`BrowserRouter`, so every routed page is a descendant of both.

### 3.5 The Loading / Success / Failure pattern (`PrimeDealsSection`)
This is one of the most common shapes in real-world React: any UI that
depends on a network call needs at minimum three renderings —
"waiting", "got data", and "something went wrong". Because there's no
real backend for products here, `setTimeout` stands in for
`await fetch(...)`, but the **shape of the code is identical to a real
API call**:
```
INITIAL → LOADING → (SUCCESS or FAILURE)
```
An `apiStatusConstants` object holds the four state names as constants
instead of raw strings, so a typo like `'sucess'` fails loudly (as an
undefined constant) instead of silently breaking an `===` comparison.

Applied to the brief:
- **Success** — Prime user (`isPrime === true`) → "Exclusive Prime
  Deals" banner with a preview strip of deal images.
- **Failure** — Non-Prime user (`isPrime === false`) → "Get Exclusive
  Deals" upsell banner encouraging them to flip the Header toggle.
- **Loading** — shown for both, for a simulated 1.2s, every time the
  toggle changes (because the effect's dependency array is `[isPrime]`).

### 3.6 Conditional rendering
Three different techniques appear on purpose, each suited to its case:
- **Ternary (`cond ? <A/> : <B/>`)** in `Products.jsx` — exactly one of
  two things must render (`PrimeProductList` vs `ProductList`), used
  because a ternary is an *expression* and can sit inside JSX curly
  braces, unlike `if/else`.
- **`switch`** in `PrimeDealsSection.jsx` — three-plus mutually
  exclusive branches (loading/success/failure) all returning JSX for
  the same variable; reads more clearly than a long `if/else if` chain.
- **Short-circuit `&&`** in `Header.jsx` (cart badge) and `ProductCard`
  (original price) — render something *only if* a value is truthy,
  otherwise render nothing at all.

### 3.7 Rendering lists with `.map()` and `key`
`ProductList`, `PrimeProductList`, and `Cart`'s item list all use
`.map()` to turn an array of data into an array of JSX elements. Every
one of those elements gets a **unique, stable `key`** (`product.id` /
`item.id`) — this isn't optional decoration, it's how React tells which
list item is which across re-renders, so that toggling Prime or
changing a quantity updates the right row instead of scrambling/
recreating the whole list.

### 3.8 Component composition & reusability (`ProductCard`)
Instead of `ProductList` and `PrimeProductList` each containing their
own card markup, both render `<ProductCard product={...} isPrimeDeal />`
and let `ProductCard` own the visual details and the "Add to Cart"
click handler. One boolean prop (`isPrimeDeal`) switches on the gold
"Prime" visual treatment; the underlying data shape and behaviour stay
identical either way. Change the card once, both grids update.

### 3.9 Immutable state updates & derived state (`CartContext`)
Every cart update function builds a **new** array with `.map()`,
`.filter()`, or spread (`[...prevList, newItem]`) instead of mutating
`cartList` in place (`.push()`, `item.quantity++`). React decides
whether to re-render by comparing the *old* array reference to the
*new* one; mutating in place keeps the same reference and can cause the
UI to silently miss an update.

`cartItemsCount` and `cartTotal` are **not** stored in `useState` at
all — they're recalculated from `cartList` on every render
(`cartList.length`, `cartList.reduce(...)`). Anything that *can* be
computed from existing state shouldn't be duplicated into a second
`useState`, because the two copies can drift out of sync.

### 3.10 Controlled form inputs (`LoginForm`)
Both `<input>`s set `value={state}` *and* `onChange={handler}` —
React (not the DOM) is the single source of truth for what's typed.
Every keystroke updates state, which re-renders the input with the new
value already in place. This is what allows `OnSubmitForm` to read
`userName`/`password` from state instead of querying the DOM directly.

### 3.11 `async`/`await` + Fetch API (`LoginForm`)
`OnSubmitForm` is declared `async` so the network call can be
`await`-ed instead of chained with `.then()`. `response.ok` is a
built-in boolean on the Fetch API's `Response` object (true for any 2xx
status) and is the standard way to branch into success vs failure
handling.

### 3.12 Route protection (`GatekeeperComponent`)
A **wrapper component** placed around `<Routes>` in `App.jsx`. On every
navigation (its `useEffect` depends on `location.pathname`) it checks
the `jwt_token` cookie via `js-cookie` and redirects:
logged-out user on a protected route → `/LoginForm`;
logged-in user on the public `/LoginForm` route → `/products`.
Centralising this in one place means no individual page has to
remember to check auth itself.

### 3.13 Routing basics (`App.jsx`)
- `BrowserRouter` — uses the HTML5 History API so URLs look like
  `/products` rather than `/#/products` (that's `HashRouter`, unused
  here).
- `Routes` / `Route` — declarative "URL → component" mapping.
- `path='*'` — a wildcard route, deliberately placed **last** so it only
  catches URLs that matched nothing above it (route order matters;
  react-router checks top-to-bottom).
- `Link` (in `Header`) vs `navigate()` (in `LoginForm`,
  `GatekeeperComponent`) — `Link` renders an actual anchor a user
  clicks; `navigate()` is used when redirecting *programmatically* as a
  side effect (after login succeeds, after an auth check fails).

### 3.14 Cookies for auth persistence
`js-cookie`'s `Cookies.set('jwt_token', token, { expires: 30 })` and
`Cookies.get('jwt_token')` store the login token in a real browser
cookie (not React state), so the user stays logged in across page
refreshes and even after closing and reopening the tab — something
`useState` alone could never do, since it resets on every reload.

---

## 4. The Prime Deals feature, end to end

1. **Header** renders a toggle switch bound to `PrimeContext`. Clicking
   it calls `togglePrime()`, flipping `isPrime` for the *entire app*.
2. **Products** page reads `isPrime` and always renders
   `<PrimeDealsSection/>` first, then **exactly one** of
   `<PrimeProductList/>` or `<ProductList/>` below it.
3. **PrimeDealsSection** re-runs its (simulated) fetch every time
   `isPrime` changes, showing Loading → then Success ("Exclusive Prime
   Deals" preview) or Failure ("Get Exclusive Deals" upsell).
4. Every card (Prime or regular) uses the shared **ProductCard**
   component and its "Add to Cart" button calls `addCartItem()` from
   **CartContext**.
5. **Cart** page reads that same context and renders quantities, a
   running total (`cartTotal`, derived state), and an empty-cart state
   when nothing's been added yet.

---

## 5. Design system (CSS)

A small, consistent token set is reused across every stylesheet instead
of one-off colors per component:

| Token | Hex | Used for |
|---|---|---|
| Background | `#ffffff` | Every page background (the "premium white" look) |
| Ink (text) | `#1b1b2f` | Headings, primary text, buttons |
| Prime gold | `#c9a227` / `#e9c46a` | Prime toggle, Prime ribbon, Prime CTAs |
| Plum (secondary) | `#453f78` | Cart badge, hover states on primary buttons |
| Neutral grey | `#f5f5f7` | Card image backgrounds, hover surfaces, loading banner |

**Type:** `Fraunces` (serif, weight 600/700) for display headings gives
the brand a bit of editorial/fashion personality; `Inter` (sans) for
body copy and UI controls keeps everything else legible and neutral.
Both are loaded once via `@import` from Google Fonts in `index.css` and
reused via `font-family` in every component stylesheet.

**Signature element:** the gold sliding Prime toggle in the Header,
echoed by a gold ribbon + gold "Add to Cart" button on Prime cards —
one consistent visual cue for "this is the premium experience" that
shows up in exactly the places the user's membership status actually
matters.

---

## 6. Known simplifications (by design, since there's no backend)

- `data/productsData.js` is a static stand-in for what would normally
  be a `GET /products` and `GET /prime-deals` API response.
- `PrimeDealsSection`'s "fetch" is a `setTimeout`, not a real network
  call — but it's structured exactly like one so swapping in
  `fetch(...)` later only touches that one file.
- The Cart's "Checkout" button is not wired to a payment flow — it's a
  layout placeholder for a step outside this project's scope.

Totally get it — Context is one of those things that clicks once you see *why* it exists, not just the syntax. Let me build it up from the problem it solves, using your actual code as the example.

## The problem: *prop drilling*

Without *useContext*, if `Header` needs to change `isPrime` and `Products` needs to read it, the only way to share that state is to lift it up to a common parent and pass it down as props:

```
App (holds isPrime state)
 └─ passes isPrime + togglePrime as props down to...
    Routes
    └─ Products (needs isPrime) — passes it further down to...
    Header (actually uses it)
```

Every component in between (`Routes`, maybe more) has to accept and forward props it never actually uses itself, just so they reach the bottom. That's called **prop drilling**, and it gets painful fast as the tree grows.

## The fix: Context = a radio broadcast

Context lets one component **broadcast** a value, and any descendant — no matter how deep — can **tune in** directly, skipping all the components in between.

Three ingredients, always in this order:

**1. Create the channel** ```javascript const PrimeContext = createContext(null) ``` This just makes an empty *channel.* Nobody's listening or broadcasting yet.

**2. Broadcast a value from a Provider**
```javascript
const PrimeProvider = ({ children }) => {
    const [isPrime, setIsPrime] = useState(false)
    const togglePrime = () => setIsPrime(prev => !prev)

    return (
    <PrimeContext.Provider value={{ isPrime, togglePrime }}>
    {children}
    </PrimeContext.Provider>
    )
}
```
`value={{...}}` is what gets broadcast. Anything wrapped inside `<PrimeContext.Provider>` — no matter how many levels deep — can pick it up.

**3. Tune in from anywhere with `useContext`** ```javascript const isPrime = useContext(PrimeContext).isPrime ``` That's it — no props passed through anything in between.

## Where the *wiring* actually happens

```
App.jsx
    <PrimeProvider>          ← broadcast starts here
    <BrowserRouter>
    <Routes>
    <Route path=*/products* element={<Products/>} />   ← tunes in
    </Routes>
    </BrowserRouter>
    </PrimeProvider>
```
`Products` and `Header` are both *inside* `<PrimeProvider>`, so both can call `useContext(PrimeContext)` and get the same live value — even though they're rendered on completely different pages and never talk to each other directly.

## Why `usePrime()` instead of `useContext(PrimeContext)` everywhere

```javascript const usePrime = () => useContext(PrimeContext) ``` This is just a nicer name — a *custom hook* that wraps the built-in one. Instead of every file writing `useContext(PrimeContext)` and importing `PrimeContext` itself, they just do: ```javascript import { usePrime } from '../../context/PrimeContext' const { isPrime, togglePrime } = usePrime() ``` Shorter, and if you ever rename or restructure `PrimeContext` internally, only this one file needs to change.

## Quick mental model

| Piece | Analogy |
|---|---|
| `createContext()` | Setting up a radio frequency |
| `<Provider value={...}>` | The radio station broadcasting |
| `useContext(Context)` | Any radio tuned to that frequency |
| Custom hook (`usePrime`) | A labeled preset button so you don't have to remember the frequency number |

Want me to drop a polished version of this (formatted with your project's actual file names) straight into the **README** as a new section?