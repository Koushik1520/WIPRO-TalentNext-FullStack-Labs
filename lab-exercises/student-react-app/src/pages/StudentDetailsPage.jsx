import { useParams } from 'react-router-dom'
import StudentDetails from '../components/StudentDetails.jsx'
import { useNavigate } from 'react-router-dom'

export default function StudentDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  return (
    <div className="students-page">
      <nav className="sub-nav">
        <button className="nav-tab" onClick={() => navigate('/students')}>Back to List</button>
      </nav>
      <main className="students-main">
        <StudentDetails id={id} onBack={() => navigate('/students')} onDeleted={() => navigate('/students')} />
      </main>
    </div>
  )
}
