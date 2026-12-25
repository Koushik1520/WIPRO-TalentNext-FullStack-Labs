export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} StudentHub Management System. Built for TalentNext Full-Stack Labs.</p>
        <div className="footer-links">
          <span>Spring Boot Backend</span>
          <span>React Frontend</span>
          <span>MySQL Database</span>
        </div>
      </div>
    </footer>
  )
}
