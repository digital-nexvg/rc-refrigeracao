import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const gtmId = import.meta.env.VITE_GTM_ID?.trim()
if (gtmId) {
  if (!/^GTM-[A-Z0-9]+$/.test(gtmId)) {
    console.error('VITE_GTM_ID inválido. Use o formato GTM-XXXXXXX.')
  } else {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
    document.head.appendChild(script)
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
