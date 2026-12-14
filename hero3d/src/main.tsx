import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Mounts into the container Hugo's homepage provides (layouts/index.html).
// Whatever Hugo rendered inside it (a no-JS fallback for crawlers) is replaced.
const el = document.getElementById('hero3d')
if (el) createRoot(el).render(<App />)
