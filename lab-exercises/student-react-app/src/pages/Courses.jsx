import { Link } from 'react-router-dom'

export default function Courses() {
  const courses = [
    { name: 'Mathematics', code: 'MATH101', credits: 4 },
    { name: 'Physics', code: 'PHY101', credits: 4 },
    { name: 'Computer Science', code: 'CS101', credits: 5 },
    { name: 'English', code: 'ENG101', credits: 3 },
    { name: 'History', code: 'HIST101', credits: 3 },
  ]
  return (
    <div className="courses-page">
      <h2>Course Catalog</h2>
      <p>Explore available courses in the Student Management System.</p>
      <div className="course-grid">
        {courses.map(c => (
          <div className="course-card" key={c.code}>
            <h3>{c.name}</h3>
            <span className="course-code">{c.code}</span>
            <span className="credits">{c.credits} Credits</span>
            <Link to="/students" className="btn btn-outline btn-small">Enroll Students</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
