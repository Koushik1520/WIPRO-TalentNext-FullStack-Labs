import { useState } from 'react'
import { studentApi } from '../services/api.js'

export default function StudentForm({ student, onSave, onCancel }) {
  const initial = {
    studentName: student?.studentName || '',
    department: student?.department || '',
    email: student?.email || '',
    marks: student?.marks || '',
  }
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState({ text: '', type: 'success' })
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.studentName.trim()) e.studentName = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (form.marks === '') e.marks = 'Marks required'
    else {
      const m = Number(form.marks)
      if (m < 0 || m > 100) e.marks = 'Marks must be 0-100'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const payload = { ...form, marks: Number(form.marks) }
      if (student) await studentApi.update(student.studentId, payload)
      else await studentApi.create(payload)
      setMsg({ text: student ? 'Student updated!' : 'Student created!', type: 'success' })
      onSave()
    } catch (err) {
      setMsg({ text: err.message || 'Save failed', type: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-card">
      <h2>{student ? 'Edit Student' : 'Register Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            name="studentName"
            placeholder="Enter full name"
            value={form.studentName}
            onChange={handleChange}
            className={`input ${errors.studentName ? 'error' : ''}`}
          />
          {errors.studentName && <span className="error-text">{errors.studentName}</span>}
        </div>
        <div className="form-group">
          <label>Department</label>
          <input
            name="department"
            placeholder="e.g. Computer Science"
            value={form.department}
            onChange={handleChange}
            className={`input ${errors.department ? 'error' : ''}`}
          />
          {errors.department && <span className="error-text">{errors.department}</span>}
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="student@example.com"
            value={form.email}
            onChange={handleChange}
            className={`input ${errors.email ? 'error' : ''}`}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label>Marks (0-100)</label>
          <input
            name="marks"
            type="number"
            min="0"
            max="100"
            placeholder="Enter marks"
            value={form.marks}
            onChange={handleChange}
            className={`input ${errors.marks ? 'error' : ''}`}
          />
          {errors.marks && <span className="error-text">{errors.marks}</span>}
        </div>
        {msg.text && <div className={`msg ${msg.type}`}>{msg.text}</div>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving...' : student ? 'Update Student' : 'Create Student'}
          </button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
