import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import StudentForm from '../components/StudentForm.jsx'
import { studentApi } from '../services/api.js'

export default function StudentEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    studentApi.getById(Number(id)).then(setStudent).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="students-page">
      <nav className="sub-nav">
        <button className="nav-tab" onClick={() => navigate('/students')}>Back to List</button>
      </nav>
      <main className="students-main">
        <StudentForm
          student={student}
          onSave={() => navigate('/students')}
          onCancel={() => navigate('/students')}
        />
      </main>
    </div>
  )
}
