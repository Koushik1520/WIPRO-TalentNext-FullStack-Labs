import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">Student<span className="accent">Hub</span></span>
        </Link>
        <nav className="nav-links">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/about" className="nav-link">About</Link>
              <button className="btn btn-primary" onClick={() => navigate('/register')}>
                Register
              </button>
            </>
          ) : (
            <>
              <Link to="/students" className="nav-link">Students</Link>
              <Link to="/courses" className="nav-link">Courses</Link>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <button className="btn btn-outline" onClick={logout}>
                Logout ({user?.name || 'User'})
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
