import './Nav.css'

import React from 'react'

function Nav() {
  return (
    <nav className="Navbar">
        <div className="h1-logo">
            <h1>Home</h1>
        </div>
        <div className="right-side-nav">
            <ul>
                <li>Sign Up</li>
                <li>Login</li>
            </ul>
        </div>
    </nav>
  )
}

export default Nav