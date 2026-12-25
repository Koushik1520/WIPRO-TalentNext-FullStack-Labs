import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api.js'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', phone: '' })
  const [msg, setMsg] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await api.authRegister({ name: form.name, email: form.email, password: form.password, role: form.role, phone: form.phone })
      if (res.success) { setMsg({ text: 'Registered successfully! Please log in.', type: 'success' }); setTimeout(()=>navigate('/login'),1200) }
      else setMsg({ text: res.message || 'Registration failed', type: 'error' })
    } catch { setMsg({ text: 'Registration failed', type: 'error' }) }
    finally { setSubmitting(false) }
  }
  return (
    <div className="form-card" style={{maxWidth:'400px'}}>
      <h2>Create Account</h2>
      <p>Join as a customer, agent, or property owner</p>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label>Full Name</label><input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required /></div>
        <div className="form-group"><label>Email</label><input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required /></div>
        <div className="form-group"><label>Phone</label><input name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} required /></div>
        <div className="form-group"><label>Password</label><input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required /></div>
        <div className="form-group"><label>Register As</label><select name="role" value={form.role} onChange={handleChange}><option value="customer">Customer</option><option value="agent">Agent</option><option value="owner">Owner</option></select></div>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>{submitting?'Creating...':'Create Account'}</button>
      </form>
        <p style={{textAlign:'center',marginTop:'1rem',fontSize:'0.9rem',color:'var(--muted)'}}>
        Already have an account? <button type="button" className="link-btn" onClick={()=>navigate('/login')}>Sign In</button>
      </p>
    </div>
  )
}
