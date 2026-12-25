import { useState } from 'react'
import { api } from '../services/api.js'

export default function EnquiryForm({ propertyId, propertyTitle, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [msg, setMsg] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.createEnquiry({ propertyId, propertyTitle, ...form })
      setMsg({ text: 'Enquiry submitted successfully! Agent will contact you.', type: 'success' })
      onSuccess && onSuccess()
    } catch { setMsg({ text: 'Failed to submit enquiry.', type: 'error' }) }
    finally { setSubmitting(false) }
  }
  return (
    <div className="form-card">
      <h2>Submit Enquiry</h2>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label>Name</label><input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required /></div>
        <div className="form-group"><label>Email</label><input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required /></div>
        <div className="form-group"><label>Phone</label><input name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} required /></div>
        <div className="form-group"><label>Message</label><textarea name="message" rows="3" placeholder="Your requirements..." value={form.message} onChange={handleChange} /></div>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>{submitting?'Submitting...':'Submit Enquiry'}</button>
      </form>
    </div>
  )
}
