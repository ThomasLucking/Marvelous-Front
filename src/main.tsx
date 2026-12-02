import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import System from './pages/System.tsx'

// The one route besides the front page (ARCHITECTURE.md: no router library).
const isSystem = /\/system\/?$/.test(window.location.pathname)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isSystem ? <System /> : <App />}
  </StrictMode>,
)
