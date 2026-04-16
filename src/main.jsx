import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Bootstrap CSS + JS (required for components like navbar collapse)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// Bootstrap Icons (required for bi bi-* icon classes)
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import { BrowserRouter, createBrowserRouter } from 'react-router-dom'
import App from './App.jsx'


  
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
