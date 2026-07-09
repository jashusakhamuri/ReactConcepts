# LearnHOOK

**React hooks, explained properly.** A real, routed React app — not a slideshow — where every core hook gets the same deep treatment: what it is, why it exists, the actual bug you hit without it, the fix, how it works internally, real-world use cases, when to use it, when *not* to, interview questions, common mistakes, and two live, running demo components side by side — one broken without the hook, one fixed with it. Open your browser console while you click around; every demo logs what's actually happening on each render.

Built by **LearnHOOKS with Jashu**.

---

## Getting started

```bash
cd LearnHOOK
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

**Requirements:** Node.js 18+ and npm. No other setup needed — this is a plain Vite + React + React Router project, no backend, no environment variables.

---

## Project structure

```
LearnHOOK/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                 # React root + BrowserRouter
│   ├── App.jsx                  # Route table — every hook page lives here
│   ├── index.css                # All styling, one file, CSS variables
│   ├── components/
│   │   ├── Sidebar.jsx          # Nav — also exports the route list (hookRoutes)
│   │   ├── Footer.jsx           # "LearnHOOKS with Jashu" — on every page
│   │   ├── HookLayout.jsx       # The shared template every hook page renders through
│   │   ├── Signature.jsx        # Annotated hook syntax bar (the labeled code diagram)
│   │   ├── Section.jsx          # Section / Callout / DemoCard building blocks
│   │   ├── CodeCompare.jsx      # Side-by-side "without vs with" code block
│   │   └── ListItems.jsx        # MistakeItem / QAItem for the last two sections
│   ├── pages/
│   │   ├── Home.jsx             # / — hook directory
│   │   ├── CheatSheet.jsx       # /cheat-sheet — all 8 hooks compared in one table
│   │   ├── UseStatePage.jsx     # /use-state
│   │   ├── UseEffectPage.jsx    # /use-effect
│   │   ├── UseRefPage.jsx       # /use-ref
│   │   ├── UseReducerPage.jsx   # /use-reducer
│   │   ├── UseContextPage.jsx   # /use-context
│   │   ├── UseMemoPage.jsx      # /use-memo
│   │   ├── UseCallbackPage.jsx  # /use-callback
│   │   ├── UseLayoutEffectPage.jsx # /use-layout-effect
│   │   └── NotFound.jsx         # * — catch-all
│   └── demos/
│       ├── useState/{WithoutState,WithState}.jsx
│       ├── useEffect/{WithoutEffect,WithEffect}.jsx
│       ├── useRef/{WithoutRef,WithRef}.jsx
│       ├── useReducer/{WithoutReducer,WithReducer}.jsx
│       ├── useContext/{WithoutContext,WithContext}.jsx
│       ├── useMemo/{WithoutMemo,WithMemo}.jsx
│       ├── useCallback/{WithoutCallback,WithCallback}.jsx
│       └── useLayoutEffect/{WithoutLayoutEffect,WithLayoutEffect}.jsx
```

Each hook has its **own page component** (a real routed page, not a tab in a single file) and its **own pair of demo components** — the "without the hook" version and the "with the hook" version are two separate, real, independently runnable React components, each with comments and `console.log` calls explaining exactly what's happening on each render. `HookLayout.jsx` is the one shared template that lays every page out identically, so the content differs but the structure doesn't.

---

## Routes

| Route | Page | What it covers |
|---|---|---|
| `/` | Home | Directory of all 8 hooks with one-line taglines |
| `/use-state` | useState | Component memory — the starting point for all local state |
| `/use-effect` | useEffect | Syncing with the outside world after render (with the setup/cleanup pattern) |
| `/use-ref` | useRef | Mutable values that don't cause re-renders, plus real DOM access |
| `/use-reducer` | useReducer | State transitions as named actions, for state that's grown complex |
| `/use-context` | useContext | Reading a value from an ancestor Provider, no prop drilling |
| `/use-memo` | useMemo | Caching an expensive calculation between renders |
| `/use-callback` | useCallback | Caching a function's identity between renders |
| `/use-layout-effect` | useLayoutEffect | Syncing with the DOM before paint, not after |
| `/cheat-sheet` | Cheat Sheet | All 8 hooks compared side by side in one table |
| `*` | Not Found | Catch-all for unmatched routes |

Every single page — including this one — is what every route in the app renders below the content: the shared `Footer` at the bottom reading **"LearnHOOKS with Jashu."**

---

## What every hook page actually covers

Each of the 8 hook pages walks through the exact same ten things, in this order:

1. **What is it?** — a plain-language definition of the hook's signature and return value.
2. **Why do we need it?** — the underlying problem in React's model that this hook exists to solve.
3. **The problem without it** — a real, runnable code snippet showing the naive/broken approach, and exactly what goes wrong.
4. **The solution with it** — the same scenario fixed, with an explanation of why the fix works.
5. **How it works internally** — what React is actually doing under the hood (hook slots, render order, reconciliation, timing).
6. **Real-world examples** — concrete places you'll actually reach for this hook in production code.
7. **When NOT to use it** — the situations where this hook is the wrong tool, and what to use instead.
8. **When to use it** — the situations where it's clearly the right call.
9. **Interview questions** — common questions asked about this hook, each with a full, real answer (not a one-liner).
10. **Common mistakes** — specific bugs people actually write, paired with the fix for each.

Then, at the bottom of every page: **two live demo components, running side by side** — the without-hook version and the with-hook version — so you can click both, open the console, and watch the actual difference in behavior instead of just reading about it.

---

## Difference between the hooks (the short version)

The three questions people actually get stuck on:

### useState vs useReducer
- `useState` says: *"here's the new value, use it."*
- `useReducer` says: *"here's what happened (an action) — you (the reducer) work out the new value."*
- **Start with `useState`.** Switch to `useReducer` once you have several `useState` calls that always update together, or the update logic itself has become complex enough to deserve its own name and its own tests.

### useEffect vs useLayoutEffect
- Identical API. Different timing.
- `useEffect` runs **after** the browser paints — asynchronous, never blocks rendering. The correct default almost always.
- `useLayoutEffect` runs **before** the browser paints — synchronous, blocks rendering until it finishes. Reach for it only when you can point to an actual visible flicker (usually from measuring/adjusting layout) that it fixes.

### useMemo vs useCallback
- Same caching mechanism underneath, different cargo.
- `useMemo(fn, deps)` caches what `fn` **returns** — a value.
- `useCallback(fn, deps)` caches `fn` **itself** — a function. In fact, `useCallback(fn, deps)` is just shorthand for `useMemo(() => fn, deps)`.

### useRef vs useState
- Both persist a value across renders. The entire difference is re-rendering.
- `useState`: *"this changed, please redraw the screen."*
- `useRef`: *"remember this quietly, don't redraw anything."*
- Ask yourself: does the screen need to look different because of this value? Yes → `useState`. No → `useRef`.

### useContext vs prop drilling
- Passing a prop down 1–2 levels is normal React — don't reach for context there.
- Context earns its keep around 4+ levels deep, or when many unrelated branches of the tree all need the same value independently.

The full comparison table — purpose, return value, whether it triggers a re-render, and what each hook is most often confused with — lives on the **[Cheat Sheet](#)** page (`/cheat-sheet`) inside the running app.

---

## Notes on the demo components

- Every "without the hook" demo genuinely reproduces the real bug — nothing is faked or simulated for effect. A couple are deliberately capped (e.g. the `useEffect` demo caps runaway interval creation at 6 instead of letting it run forever) purely so the demo doesn't degrade your browser tab; the code comments call this out explicitly.
- Every demo logs to `console.log` on the events that matter (renders, effect runs, cleanups, dispatches) so you can watch the hook's actual behavior in real time, not just its visual output.
- All demos are self-contained, real React components using real hooks — copy any of them straight into your own project to experiment further.

---

## Tech stack

- [Vite](https://vitejs.dev/) — dev server & build tool
- [React 18](https://react.dev/) — function components + hooks only, no class components anywhere
- [React Router v6](https://reactrouter.com/) — client-side routing between hook pages
- Plain CSS (`src/index.css`) — no framework, custom properties for the whole color/type system

No external UI libraries, no state management library — the whole point of this project is to show what each hook does on its own, without anything else doing the work for it.
