import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <Link to="/" className="brand-logo">
            <span className="logo-dot"></span>
            CYBER-ASSISTANT
          </Link>
          <nav className="nav-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              end
            >
              Home
            </NavLink>
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Dashboard
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Cyber-Minimalist Assistant. All rights reserved.</p>
      </footer>
    </div>
  )
}
