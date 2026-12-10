
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { makeSignatures } from './signature'

async function startApp() {
  const root = document.getElementById('root')

  if (!root) {
    console.error('Root element not found')
    return
  }

  try {
    await makeSignatures()
  } catch (error) {
    console.error('Signature generation failed:', error)
  }

  try {
    const { default: App } = await import('./App.tsx')

    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  } catch (error) {
    console.error('Portfolio failed to load:', error)

    root.innerHTML = `
      <div style="background:#04060d;color:white;padding:40px;min-height:100vh">
        <h2>Portfolio loading failed</h2>
        <p>Please check the browser console.</p>
      </div>
    `
  }
}

void startApp()
