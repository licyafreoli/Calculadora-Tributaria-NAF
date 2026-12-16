/**
 * Ponto de entrada do frontend: monta o React em #root
 * com StrictMode e os estilos globais (index.css).
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
