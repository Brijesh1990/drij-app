import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LayoutApp from './LayoutApp'
import './Style.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <LayoutApp />
  </StrictMode>,
)
