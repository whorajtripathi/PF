// main.jsx — The entry point of your React app
// This is where React "mounts" onto the HTML page

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// 🚀 REACT CONCEPT: createRoot (React 18+)
// We tell React: "Find the #root div in index.html and take control of it."
// Everything inside App() will render inside that <div id="root">.
createRoot(document.getElementById('root')).render(
  // StrictMode is a development tool — it double-invokes renders
  // to help catch side effects. It has NO effect in production.
  <StrictMode>
    <App />
  </StrictMode>,
)