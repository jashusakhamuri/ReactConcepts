import { createContext, useContext, useState } from 'react'

// Created with createContext so that any component in the tree can read
// "isPrime" without us having to pass it down as a prop through every
// level (this is called "prop drilling" and gets messy fast once more
// than 2-3 components need the same piece of state).
const PrimeContext = createContext(null)

const PrimeProvider = ({ children }) => {
  // isPrime is the single source of truth for the toggle. It starts as
  // false (Non-Prime) because a fresh visitor is assumed to be a regular
  // shopper until they flip the switch in the Header.
  const [isPrime, setIsPrime] = useState(false)

  const togglePrime = () => {
    setIsPrime((prevValue) => !prevValue)
  }

  // Whatever we put inside "value" is what every consumer receives when
  // it calls useContext(PrimeContext). We only expose what's needed
  // (the flag + the function to change it) instead of the raw setter,
  // so nobody outside this file can set isPrime to something invalid.
  // provider function 
  return (
    <PrimeContext.Provider value={{ isPrime, togglePrime }}>
      {children}
    </PrimeContext.Provider>
  )
}

// Small custom hook wrapper. Components will call usePrime() instead of
// useContext(PrimeContext) directly - this keeps the import list shorter
// in every consumer and gives us one place to add error handling later
// (e.g. throwing if usePrime() is called outside a PrimeProvider).
const usePrime = () => useContext(PrimeContext)

export { PrimeProvider, usePrime }

/*
CONCEPT NOTES - React Context API
----------------------------------
Problem this solves: The Prime/Non-Prime toggle lives visually in the
Header, but the Products page (and any product card, deep in the tree)
needs to know its value too. Passing it as a prop would mean threading
"isPrime" through App -> Products -> ProductList -> ProductCard even
though most of those components don't care about it themselves.

Context solves this with a Provider/Consumer pair:
1. createContext() makes a "channel".
2. <PrimeContext.Provider value={...}> broadcasts a value down the tree.
3. useContext(PrimeContext) lets ANY descendant tune into that channel,
   no matter how deeply nested, without props.

Why a separate custom hook (usePrime)? It's a common React pattern
because it hides the implementation detail (that we're using
PrimeContext under the hood) from the rest of the app - if we ever
rename PrimeContext or add validation, only this file changes.

Why we didn't use Redux/Zustand here: for a single boolean flag shared
across a handful of components, Context + useState is simpler and needs
zero extra libraries. Redux earns its complexity when state gets large,
is updated from many unrelated places, or needs middleware (logging,
async side-effects) - not the case for one toggle.
*/
