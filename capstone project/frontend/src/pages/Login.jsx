import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', role: 'customer' })
  const [msg, setMsg] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await api.authLogin({ email: form.email, password: form.password, role: form.role })
      if (res.success) { login({ email: form.email, role: form.role }); navigate('/dashboard') }
      else setMsg({ text: res.message || 'Login failed', type: 'error' })
    } catch { setMsg({ text: 'Login failed', type: 'error' }) }
    finally { setSubmitting(false) }
  }
  return (
    <div className="form-card" style={{maxWidth:'400px'}}>
      <h2>Welcome Back</h2>
      <p>Sign in to manage your properties and enquiries</p>
      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label>Email</label><input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required /></div>
        <div className="form-group"><label>Password</label><input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required /></div>
        <div className="form-group"><label>Role</label><select name="role" value={form.role} onChange={handleChange}><option value="customer">Customer</option><option value="agent">Agent</option><option value="owner">Owner</option></select></div>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>{submitting?'Signing in...':'Sign In'}</button>
      </form>
        <p style={{textAlign:'center',marginTop:'1rem',fontSize:'0.9rem',color:'var(--muted)'}}>
        Don't have an account? <button type="button" className="link-btn" onClick={()=>navigate('/register')}>Register</button>
      </p>
    </div>
  )
}
