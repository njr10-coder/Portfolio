import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { makeSignatures } from './signature'

// the signature images are generated first, then the app loads
function dismissLoader() {
  const loader = document.getElementById('app-loader')
  if (!loader) return
  loader.classList.add('al--done')
  window.setTimeout(() => loader.remove(), 700)
}

makeSignatures().then(async () => {
  try {
    const { default: App } = await import('./App.tsx')
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
    // let the shell paint once, then fade the inline loader out
    requestAnimationFrame(() => requestAnimationFrame(dismissLoader))
  } catch (err) {
    // never leave the user staring at the loader forever
    dismissLoader()
    console.error('Failed to start the app:', err)
  }
})
