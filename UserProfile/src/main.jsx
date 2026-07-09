// Import StrictMode from React
// StrictMode helps highlight potential problems in your app during development.
// It doesn’t affect production, but warns about unsafe lifecycles, deprecated APIs, etc.
import { StrictMode } from 'react'

// Import createRoot from React DOM
// createRoot is the new React 18 API to render components into the DOM.
import { createRoot } from 'react-dom/client'

// Import global CSS styles
import './index.css'

// Import the main App component (Parent component)
import App from './App.jsx'

// Tell React where to render the App
// document.getElementById('root') refers to <div id="root"></div> in index.html
// createRoot attaches React to that DOM node.
createRoot(document.getElementById('root')).render(
  // Wrap App in StrictMode for extra checks in development
  <StrictMode>
    <App />
  </StrictMode>,
)
 /*

 Why doesn't props.key work?

Answer:

key is a special React attribute used internally during list reconciliation. 
React removes it before passing props to the component, so props.key is undefined. 
If the component needs the same value, pass it again as a normal prop such as uniqueNo={eachItem.uniqueNo}.

 */