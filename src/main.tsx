import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fredoka'
import '@fontsource-variable/nunito'
import './base.css'
import { App } from './App'
import { hasServer, ready, restore } from './native'
import { registerWorker } from './offline'
import { flushReports } from './outbox'

// The iOS and Android apps first bring back progress the web view may have lost; they have
// no service worker (the app is installed) and no server for reports.
void restore().finally(() => {
  createRoot(document.getElementById('root')!).render(<App />)
  ready()
  registerWorker()
  if (!hasServer) return
  void flushReports()
  window.addEventListener('online', () => void flushReports())
})
