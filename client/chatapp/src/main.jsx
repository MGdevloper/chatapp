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
    <Toaster
      position="top-right"
      containerStyle={{
        top: 20,
        right: 20,
      }}
      toastOptions={{
        duration: 3000,
        style: {
          background: 'linear-gradient(135deg, rgba(108, 99, 255, 0.15) 0%, rgba(0, 170, 255, 0.10) 100%)',
          backdropFilter: 'blur(12px)',
          border: '2px solid rgba(108, 99, 255, 0.25)',
          borderRadius: '16px',
          color: '#eaf4ff',
          padding: '16px 20px',
          boxShadow: '0 15px 50px rgba(108, 99, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          fontSize: '14px',
          fontWeight: '500',
          maxWidth: '400px',
          position: 'relative',
          overflow: 'hidden',
        },
        success: {
          iconTheme: {
            primary: '#00ff66',
            secondary: 'transparent',
          },
          style: {
            border: '2px solid rgba(0, 255, 102, 0.3)',
            boxShadow: '0 15px 50px rgba(0, 255, 102, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 20px rgba(0, 255, 102, 0.1)',
          },
        },
        error: {
          iconTheme: {
            primary: '#ff4444',
            secondary: 'transparent',
          },
          style: {
            border: '2px solid rgba(255, 68, 68, 0.3)',
            boxShadow: '0 15px 50px rgba(255, 68, 68, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          },
        },
      }}
    />
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </>,
)
