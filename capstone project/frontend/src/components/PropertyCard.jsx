import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api.js'

export default function PropertyCard({ property, onEnquiry, onVisit }) {
  const navigate = useNavigate()
  const handleEnquiry = async (e) => {
    e.stopPropagation()
    const name = window.prompt('Your name:')
    if (!name) return
    try {
      await api.createEnquiry({ propertyId: property.id, name, propertyTitle: property.title, message: 'Interested in this property' })
      alert('Enquiry submitted!')
      onEnquiry && onEnquiry()
    } catch { alert('Enquiry failed') }
  }
  const handleVisit = async (e) => {
    e.stopPropagation()
    const date = window.prompt('Preferred visit date (YYYY-MM-DD):')
    if (!date) return
    try {
      await api.bookVisit({ propertyId: property.id, propertyTitle: property.title, visitDate: date })
      alert('Site visit booked!')
      onVisit && onVisit()
    } catch { alert('Booking failed') }
  }
  return (
    <article className="property-card" onClick={()=>navigate(`/properties/${property.id}`)} role="button" tabIndex={0} onKeyDown={(e)=>e.key==='Enter'&&navigate(`/properties/${property.id}`)}>
      <div className="property-img">
        <img src={property.imageUrl||'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600'} alt={property.title} />
        <span className="property-badge">{property.type}</span>
      </div>
      <div className="property-body">
        <div className="property-loc">📍 ${property.locality||''}, ${property.city||''}</div>
        <h3 className="property-title">{property.title}</h3>
        <div className="property-meta">
          <span>🛏️ ${property.bhk||'N/A'} BHK</span>
          <span>📐 ${property.area||'N/A'} sqft</span>
          <span>${property.category}</span>
        </div>
        <div className="property-price">₹${Number(property.price||0).toLocaleString()}</div>
        <div className="property-actions">
          <button className="btn btn-outline" onClick={handleEnquiry}>Enquire</button>
          <button className="btn btn-primary" onClick={handleVisit}>Visit</button>
        </div>
      </div>
    </article>
  )
}
