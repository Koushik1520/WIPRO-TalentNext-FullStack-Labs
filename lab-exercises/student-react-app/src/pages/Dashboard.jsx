import { useAuth } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h2>Student Dashboard</h2>
        <p>Welcome back, <strong>{user?.name}</strong> ({user?.email})</p>
        <div className="dashboard-stats">
          <div className="stat-card"><span className="stat-label">Total Students</span><span className="stat-value">—</span></div>
          <div className="stat-card"><span className="stat-label">Departments</span><span className="stat-value">—</span></div>
          <div className="stat-card"><span className="stat-label">Avg Marks</span><span className="stat-value">—</span></div>
        </div>
        <div className="dashboard-actions">
          <Link to="/students" className="btn btn-primary w-auto">Manage Students</Link>
          <button className="btn btn-outline" onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  )
}
