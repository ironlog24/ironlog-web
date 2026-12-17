import './polyfills'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import { captureInvite } from './data/social'
import '@fontsource/bebas-neue/400.css'
import '@fontsource-variable/inter'
import './index.css'

captureInvite()

// Neue Version installiert (Service Worker übernimmt) → einmal neu laden, damit Code und Dateien zusammenpassen.
// Nur bei einem Update, nicht beim allerersten Besuch. Ein laufendes Training liegt im localStorage und bleibt erhalten.
if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
  let reloaded = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return
    reloaded = true
    window.location.reload()
  })
}

const Router = import.meta.env.MODE === 'artifact' ? MemoryRouter : BrowserRouter

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </Router>
  </React.StrictMode>,
)
