import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>

// The production build prerenders each page. Vite development starts with an empty root.
if (import.meta.env.DEV) createRoot(root).render(app)
else hydrateRoot(root, app)
