export default function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h2>About StudentHub</h2>
        <p>StudentHub is a full-stack Student Management System built as part of the TalentNext Full-Stack Labs.</p>
        <h3>Tech Stack</h3>
        <ul className="tech-list">
          <li>Spring Boot 3 (Backend)</li>
          <li>Spring Data JPA + MySQL</li>
          <li>React + Vite (Frontend)</li>
          <li>Spring Cloud (Eureka, Gateway)</li>
          <li>Resilience4J, Kafka</li>
        </ul>
        <h3>Features</h3>
        <ul className="tech-list">
          <li>CRUD operations via REST APIs</li>
          <li>Global exception handling & validation</li>
          <li>Pagination, sorting, filtering</li>
          <li>Swagger OpenAPI documentation</li>
          <li>Microservices with service discovery</li>
        </ul>
      </div>
    </div>
  )
}
