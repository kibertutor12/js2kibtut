import { Outlet, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import './Layout.css'

function Layout() {
  const location = useLocation()
  const { coins, isAdmin, logoutAdmin } = useStore()
  
  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">JS Академия</span>
        </Link>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <span>🏠</span>
            <span>Главная</span>
          </Link>
          <Link 
            to="/profile" 
            className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
          >
            <span>👤</span>
            <span>Профиль</span>
          </Link>
          <Link 
            to="/shop" 
            className={`nav-link ${location.pathname === '/shop' ? 'active' : ''}`}
          >
            <span>🎁</span>
            <span>Награды</span>
          </Link>
        </nav>
        
        <div className="header-right">
          {isAdmin && (
            <div className="admin-badge" onClick={logoutAdmin}>
              <span>👑</span>
              <span>Админ</span>
            </div>
          )}
          <div className="coins-display">
            <span className="coin-icon">🪙</span>
            <motion.span 
              key={coins}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              className="coin-count"
            >
              {coins}
            </motion.span>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="page-container"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  )
}

export default Layout
