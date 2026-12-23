import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* עוטפת את כל האתר בראוטר - מאפשרת ניווט בין קומפוננטות */}
    {/* בנויה כקונטקסט - כל הצאצאים של אפ מכירים את התוכן שלה */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
