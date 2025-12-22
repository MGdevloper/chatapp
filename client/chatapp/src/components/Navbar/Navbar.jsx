import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './navbar.css'
import axios from 'axios'
import toast from 'react-hot-toast'

function    Navbar({ userName }) {
  const navigate = useNavigate()
  const [isHoveringLogout, setIsHoveringLogout] = useState(false)

  const handleLogout = async () => {
    
    let res = await axios.post("http://192.46.209.204:5000/logout", null)
    console.log(res.data.success);
    if(res.data.success==true)
    {
      navigate("/login")

    }

    else{
      toast.error("error while logout")
    }


    

    
  }

  return (
    <nav className="navbar-container">
      {/* Background with gradient and blur */}
      <div className="navbar-bg"></div>

      <div className="navbar-content">
        {/* Left side - Logo and User Name */}
        <div className="navbar-left">
          <div className="navbar-logo">
            <div className="logo-icon">LC</div>
            <span className="logo-text">Let's Colab</span>
          </div>
          <div className="navbar-user">
            <span className="user-greeting">Welcome back,</span>
            <span className="user-name">{userName || 'User'}</span>
          </div>
        </div>

        {/* Right side - Logout Button */}
        <div className="navbar-right">
          <button
            className={`logout-btn ${isHoveringLogout ? 'hovering' : ''}`}
            onClick={handleLogout}
            onMouseEnter={() => setIsHoveringLogout(true)}
            onMouseLeave={() => setIsHoveringLogout(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="logout-icon"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Animated border effect */}
      <div className="navbar-border"></div>
    </nav>
  )
}

export default Navbar
