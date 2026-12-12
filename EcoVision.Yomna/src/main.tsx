import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-arabic'
import '@fontsource/holtwood-one-sc'
import './shared/styles/globals.css'
import './shared/i18n'
import { initUiPreferences } from './shared/lib/uiPreferences'
import App from './App.tsx'

initUiPreferences()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)