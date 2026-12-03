import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import System from './pages/System.tsx'

// Two routes besides the front page (ARCHITECTURE.md: no router library).
const path = window.location.pathname
const Page = /\/system\/?$/.test(path)
  ? System
  : /\/example_3d\/?$/.test(path)
    ? lazy(() => import('./pages/Example3d.tsx')) // three.js loads only here, never with the front page
    : App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense>
      <Page />
    </Suspense>
  </StrictMode>,
)
