import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard.jsx'
import { api } from '../services/api.js'

export default function PropertyList() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ city: '', type: '', category: '', bhk: '' })

  useEffect(() => {
    load()
  }, [filters.city, filters.type, filters.category, filters.bhk])

  const load = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.city) params.city = filters.city
      if (filters.type) params.type = filters.type
      if (filters.category) params.category = filters.category
      if (filters.bhk) params.bhk = filters.bhk
      const data = await api.search(params)
      setProperties(Array.isArray(data) ? data : [])
    } catch {
      // fallback featured
      try { const d = await api.featured(); setProperties(Array.isArray(d) ? d : []) } catch {}
    } finally { setLoading(false) }
  }

  return (
    <div className="section">
      <div className="section-header">
        <div>
          <h2>Properties for Sale & Rent</h2>
          <p className="section-sub">Find your perfect home</p>
        </div>
        <Link to="/properties/add" className="btn btn-primary">+ List Property</Link>
      </div>
      <div className="search-card">
        <form className="search-form" onSubmit={(e)=>{e.preventDefault();load()}}>
          <input className="input" placeholder="City (e.g. Vijayawada)" value={filters.city} onChange={e=>setFilters({...filters,city:e.target.value})} />
          <select className="input" value={filters.type} onChange={e=>setFilters({...filters,type:e.target.value})}>
            <option value="">Property Type</option>
            <option value="SALE">For Sale</option>
            <option value="RENT">For Rent</option>
          </select>
          <select className="input" value={filters.category} onChange={e=>setFilters({...filters,category:e.target.value})}>
            <option value="">Category</option>
            <option value="APARTMENT">Apartment</option>
            <option value="HOUSE">House</option>
            <option value="VILLA">Villa</option>
            <option value="PLOT">Plot</option>
          </select>
          <select className="input" value={filters.bhk} onChange={e=>setFilters({...filters,bhk:e.target.value})}>
            <option value="">BHK</option>
            <option value={1}>1 BHK</option>
            <option value={2}>2 BHK</option>
            <option value={3}>3 BHK</option>
            <option value={4}>4 BHK</option>
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>
      <div className="properties-grid">
        {loading ? <div className="loading">Loading properties...</div> :
         properties.length === 0 ? <div className="empty">No properties found. Try adjusting filters.</div> :
         properties.map(p => (
           <div key={p.id}>
             <PropertyCard property={p} />
           </div>
         ))}
      </div>
    </div>
  )
}
