import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './app/App'
import { registerSW } from 'virtual:pwa-register'

registerSW({
  immediate: true,
  onOfflineReady() {
    console.log('MorseMaster is ready to work offline')
  },
  onRegisterError(error) {
    console.error('Service worker registration failed:', error)
  },
})

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found. Make sure the HTML has a <div id="root">.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
