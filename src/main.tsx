import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ErpProvider } from './store/ErpContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ErpProvider>
        <App />
      </ErpProvider>
    </HashRouter>
  </StrictMode>,
)
