import { useState } from 'react'
import { studentApi } from '../services/api.js'

export default function StudentSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    try {
      const data = await studentApi.search(query)
      setResults(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Search failed')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search-card">
      <h2>Student Search</h2>
      <form onSubmit={handleSearch} className="search-form">
        <input
          className="input input-search"
          placeholder="Search by student name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {loading && <div className="loading">Searching...</div>}
      {!loading && results.length > 0 && (
        <div className="results-list">
          <h3>Results ({results.length})</h3>
          {results.map(s => (
            <div className="result-item" key={s.studentId}>
              <strong>{s.studentName}</strong> <span>• {s.department} • Marks: {s.marks}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
