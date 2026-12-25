import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  return (
    <header className="header">
      <div className="nav">
        <Link to="/" className="logo">
          <span className="logo-icon">🏠</span>
          <span>RealEstate<span style={{color:'var(--accent)'}}>Hub</span></span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/properties" className="nav-link">Properties</Link>
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <button className="btn btn-primary" onClick={()=>navigate('/register')}>Register</button>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              {user?.role==='admin' && <Link to="/admin" className="nav-link">Admin</Link>}
              <button className="btn btn-outline btn-sm" onClick={logout}>Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
