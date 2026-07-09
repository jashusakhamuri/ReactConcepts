import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// This is where React actually takes over the page: it finds the
// <div id="root"> from index.html and renders <App /> inside it.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)