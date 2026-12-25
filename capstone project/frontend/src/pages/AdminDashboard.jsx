export default function AdminDashboard() {
  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <p>Manage users, properties, enquiries, and site visits</p>
      <div className="stats">
        <div className="stat"><h3>12</h3><p>Total Properties</p></div>
        <div className="stat"><h3>5</h3><p>Active Agents</p></div>
        <div className="stat"><h3>24</h3><p>Total Enquiries</p></div>
        <div className="stat"><h3>8</h3><p>Pending Visits</p></div>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Property</th><th>City</th><th>Type</th><th>Price</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td>2BHK Apartment, Vijayawada</td><td>Vijayawada</td><td>Sale</td><td>₹45,00,000</td><td><span className="status-badge status-approved">Approved</span></td><td><button className="btn btn-sm btn-outline">Edit</button></td></tr>
            <tr><td>3BHK House, Hyderabad</td><td>Hyderabad</td><td>Rent</td><td>₹25,000/mo</td><td><span className="status-badge status-pending">Pending</span></td><td><button className="btn btn-sm btn-outline">Edit</button></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
