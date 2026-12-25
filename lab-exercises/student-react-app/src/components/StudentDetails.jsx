import { useState, useEffect } from 'react'
import { studentApi } from '../services/api.js'

export default function StudentDetails({ id, onBack, onDeleted }) {
  const [s, setS] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    studentApi.getById(id)
      .then(setS)
      .catch(() => setError('Student not found'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this student?')) return
    try {
      await studentApi.delete(id)
      onDeleted()
    } catch (err) {
      setError(err.message || 'Delete failed')
    }
  }

  if (loading) return <div className="loading">Loading student details...</div>
  if (error) return <div className="error">{error}</div>

  const grade = s.marks >= 90 ? 'A+' : s.marks >= 80 ? 'A' : s.marks >= 70 ? 'B' : s.marks >= 60 ? 'C' : s.marks >= 50 ? 'D' : 'F'

  return (
    <div className="details-section">
      <div className="details-card">
        <div className="details-header">
          <div className="avatar">{s.studentName.charAt(0).toUpperCase()}</div>
          <div>
            <h2>{s.studentName}</h2>
            <p className="subtitle">{s.department} • {grade}</p>
          </div>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="label">Student ID</span>
            <span className="value">#{s.studentId}</span>
          </div>
          <div className="detail-item">
            <span className="label">Department</span>
            <span className="value">{s.department}</span>
          </div>
          <div className="detail-item">
            <span className="label">Email</span>
            <span className="value">{s.email}</span>
          </div>
          <div className="detail-item">
            <span className="label">Marks</span>
            <span className="value">{s.marks} / 100</span>
          </div>
        </div>
        <div className="progress-block">
          <label>Performance</label>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(Math.max(s.marks, 0), 100)}%` }}
            />
          </div>
          <span className="progress-text">{grade} Grade</span>
        </div>
        <div className="details-actions">
          <button className="btn btn-outline" onClick={onBack}>Back to List</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete Student</button>
        </div>
      </div>
    </div>
  )
}
