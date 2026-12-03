import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

// Redirect the home URL ("/") to the default offering: "/?offeringID=default"
if (window.location.pathname === '/' && !new URLSearchParams(window.location.search).has('offeringID')) {
  const url = new URL(window.location.href)
  url.searchParams.set('offeringID', 'default')
  window.history.replaceState(null, '', url)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
