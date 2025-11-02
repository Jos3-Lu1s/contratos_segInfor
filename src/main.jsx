import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ContratosSeginfor } from './modules/ContratosSegInfo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContratosSeginfor/>
  </StrictMode>,
)
