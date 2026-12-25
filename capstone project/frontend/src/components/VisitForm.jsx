import { useState } from 'react'
import { api } from '../services/api.js'

export default function VisitForm({ propertyId, propertyTitle, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', visitDate: '', time: '' })
  const [msg, setMsg] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.bookVisit({ propertyId, propertyTitle, ...form })
      setMsg({ text: 'Site visit scheduled! Agent will confirm shortly.', type: 'success' })
      onSuccess && onSuccess()
    } catch { setMsg({ text: 'Booking failed.', type: 'error' }) }
    finally { setSubmitting(false) }
  }
  return (
    <div className="form-card">
      <h2>Schedule Site Visit</h2>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label>Your Name</label><input name="name" placeholder="Name" value={form.name} onChange={handleChange} required /></div>
        <div className="form-group"><label>Email</label><input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required /></div>
        <div className="form-group"><label>Phone</label><input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required /></div>
        <div className="form-group"><label>Preferred Date</label><input name="visitDate" type="date" value={form.visitDate} onChange={handleChange} required /></div>
        <div className="form-group"><label>Preferred Time</label><input name="time" type="time" value={form.time} onChange={handleChange} required /></div>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>{submitting?'Booking...':'Book Site Visit'}</button>
      </form>
    </div>
  )
}
