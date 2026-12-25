import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <section className="hero">
      <h1>Find Your Dream Property</h1>
      <p>Buy, sell, or rent homes with India's most trusted real estate platform. Verified listings, site visits, and seamless enquiries.</p>
      <div className="hero-actions">
        <Link to="/properties" className="btn btn-primary">Search Properties</Link>
        <Link to="/register" className="btn btn-outline">List Your Property</Link>
      </div>
    </section>
  )
}
