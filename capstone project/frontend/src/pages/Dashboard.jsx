import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <div className="dashboard">
      <h2>User Dashboard</h2>
      <p>Welcome, <strong>{user?.email}</strong> ({user?.role})</p>
      <div className="stats">
        <div className="stat"><h3>0</h3><p>Saved Properties</p></div>
        <div className="stat"><h3>0</h3><p>Active Enquiries</p></div>
        <div className="stat"><h3>0</h3><p>Scheduled Visits</p></div>
        <div className="stat"><h3>0</h3><p>Listed Properties</p></div>
      </div>
      <div className="tabs">
        <div className="tab active">My Enquiries</div>
        <div className="tab">My Visits</div>
        <div className="tab">My Properties</div>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Property</th><th>Type</th><th>Status</th><th>Action</th></tr></thead>
          <tbody><tr><td>No records</td><td>—</td><td><span className="status-badge status-pending">Pending</span></td><td><button className="btn btn-sm btn-outline">Add</button></td></tr></tbody>
        </table>
      </div>
    </div>
  )
}
