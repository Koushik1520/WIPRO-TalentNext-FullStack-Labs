export default function Welcome() {
  return (
    <div className="welcome-section">
      <div className="welcome-card">
        <div className="welcome-icon">🎓</div>
        <h1>Welcome to StudentHub</h1>
        <p className="welcome-sub">Manage student records with full CRUD operations. Connects to the Spring Boot backend REST APIs.</p>
        <div className="welcome-features">
          <div className="feature">
            <span className="feature-icon">✨</span>
            <span>Create, Read, Update, Delete students</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🔍</span>
            <span>Search, filter, sort & paginate</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📊</span>
            <span>Marks calculator & analytics</span>
          </div>
        </div>
      </div>
    </div>
  )
}
