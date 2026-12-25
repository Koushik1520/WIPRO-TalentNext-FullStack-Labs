import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../services/api.js'
import EnquiryForm from '../components/EnquiryForm.jsx'
import VisitForm from '../components/VisitForm.jsx'

export default function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [p, setP] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('details')

  useEffect(() => {
    api.property(Number(id)).then(setP).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="loading">Loading property details...</div>
  if (!p) return <div className="error">Property not found.</div>

  return (
    <div className="details-section">
      <div className="details-card">
        <div className="details-gallery">
          <img src={p.imageUrl||'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200'} alt={p.title} />
        </div>
        <div className="details-content">
          <div className="details-head">
            <div>
              <h1>{p.title}</h1>
              <div className="details-meta">
                <span>📍 ${p.locality||''}, ${p.city||''}, ${p.state||''}</span>
                <span>• ${p.bhk||'N/A'} BHK • ${p.category}</span>
                <span>• ${p.area||'N/A'} sqft</span>
              </div>
            </div>
            <div className="details-price">₹${Number(p.price||0).toLocaleString()}</div>
          </div>
          <p className="details-desc">{p.description||'No description available.'}</p>
          <div className="details-actions">
            <button className="btn btn-primary" onClick={()=>setTab('enquiry')}>Send Enquiry</button>
            <button className="btn btn-primary" onClick={()=>setTab('visit')}>Schedule Visit</button>
          </div>
          <div className="owner-card">
            <div className="owner-avatar">{(p.ownerName||'O').charAt(0).toUpperCase()}</div>
            <div className="owner-info">
              <h4>{p.ownerName||'Property Owner'}</h4>
              <p>📞 ${p.ownerPhone||'—'}  •  ✉️ ${p.ownerEmail||'—'}</p>
            </div>
          </div>
        </div>
      </div>
      {tab==='enquiry' && <EnquiryForm propertyId={p.id} propertyTitle={p.title} onSuccess={()=>setTab('details')} />}
      {tab==='visit' && <VisitForm propertyId={p.id} propertyTitle={p.title} onSuccess={()=>setTab('details')} />}
    </div>
  )
}
