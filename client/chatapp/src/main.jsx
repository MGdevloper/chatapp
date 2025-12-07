import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import Register from './components/register/register.jsx'
import "./index.css"
import Login from './components/login/Login.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <>
    <Toaster/>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </>,
)
