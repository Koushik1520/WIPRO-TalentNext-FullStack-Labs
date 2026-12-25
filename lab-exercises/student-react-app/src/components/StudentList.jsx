import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { studentApi } from '../services/api.js'
import StudentCard from './StudentCard.jsx'
import { useDebounce } from '../hooks/useDebounce.jsx'

export default function StudentList() {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [marks, setMarks] = useState('')
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(1)
  const [sortBy, setSortBy] = useState('none')

  const debouncedSearch = useDebounce(search, 300)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      if (debouncedSearch) {
        const data = await studentApi.search(debouncedSearch)
        setStudents(Array.isArray(data) ? data : [])
        setTotalPages(1)
      } else if (department) {
        const data = await studentApi.byDepartment(department)
        setStudents(Array.isArray(data) ? data : [])
        setTotalPages(1)
      } else if (marks) {
        const data = await studentApi.byMarks(Number(marks))
        setStudents(Array.isArray(data) ? data : [])
        setTotalPages(1)
      } else if (sortBy === 'name') {
        const data = await studentApi.sortByName()
        setStudents(Array.isArray(data) ? data : [])
        setTotalPages(1)
      } else if (sortBy === 'marks') {
        const data = await studentApi.sortByMarks()
        setStudents(Array.isArray(data) ? data : [])
        setTotalPages(1)
      } else {
        const data = await studentApi.page(page, size)
        setStudents(Array.isArray(data) ? data : data.content || [])
        setTotalPages(data.totalPages || 1)
      }
    } catch (e) {
      setError(e.message || 'Failed to load students')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [debouncedSearch, department, marks, sortBy, page, size])

  if (loading) return <div className="loading">Loading students...</div>
  if (error) return <div className="error">{error}</div>

  const departments = [...new Set(students.map(s => s.department).filter(Boolean))]

  return (
    <div className="students-section">
      <div className="section-header">
        <h2>Student Records</h2>
        <div className="filters">
          <input
            className="input input-search"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="input input-select" value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <input
            className="input input-select"
            type="number"
            placeholder="Min marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => { setDepartment(''); setMarks(''); setSearch(''); setSortBy('none') }}>
            Reset
          </button>
        </div>
        <div className="sort-actions">
          <button className={`btn btn-outline ${sortBy === 'name' ? 'active' : ''}`} onClick={() => setSortBy('name')}>Sort by Name</button>
          <button className={`btn btn-outline ${sortBy === 'marks' ? 'active' : ''}`} onClick={() => setSortBy('marks')}>Sort by Marks</button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>No students found.</p>
          <button className="btn btn-primary" onClick={() => setSearch('')}>Clear filters</button>
        </div>
      ) : (
        <div className="card-grid">
          {students.map((s) => (
            <StudentCard
              key={s.studentId}
              student={s}
              onDelete={async (id) => { await studentApi.delete(id); load() }}
              onEdit={(s) => navigate(`/students/${s.studentId}/edit`)}
              onView={(id) => navigate(`/students/${id}`)}
            />
          ))}
        </div>
      )}

      {!debouncedSearch && !department && !marks && sortBy === 'none' && (
        <div className="pagination">
          <button className="btn btn-outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <span className="page-info">Page {page + 1} of {totalPages}</span>
          <button className="btn btn-outline" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  )
}
