import { useState } from 'react'
import StudentList from '../components/StudentList.jsx'
import StudentForm from '../components/StudentForm.jsx'
import StudentDetails from '../components/StudentDetails.jsx'
import MarksCalculator from '../components/MarksCalculator.jsx'
import Counter from '../components/Counter.jsx'
import StudentSearch from '../components/StudentSearch.jsx'

export default function Students() {
  const [view, setView] = useState('list')
  const [editing, setEditing] = useState(null)
  const [detailId, setDetailId] = useState(null)

  return (
    <div className="students-page">
      <nav className="sub-nav">
        <button className={`nav-tab ${view === 'list' ? 'active' : ''}`} onClick={() => { setView('list'); setEditing(null); setDetailId(null) }}>Student List</button>
        <button className={`nav-tab ${view === 'form' ? 'active' : ''}`} onClick={() => { setView('form'); setEditing(null); setDetailId(null) }}>Add Student</button>
        <button className={`nav-tab ${view === 'calc' ? 'active' : ''}`} onClick={() => { setView('calc'); setEditing(null); setDetailId(null) }}>Marks Calculator</button>
        <button className={`nav-tab ${view === 'counter' ? 'active' : ''}`} onClick={() => { setView('counter'); setEditing(null); setDetailId(null) }}>Counter</button>
        <button className={`nav-tab ${view === 'search' ? 'active' : ''}`} onClick={() => { setView('search'); setEditing(null); setDetailId(null) }}>Search</button>
      </nav>
      <main className="students-main">
        {view === 'list' && (
          <StudentList />
        )}
        {view === 'form' && (
          <StudentForm student={editing} onSave={() => { setView('list'); setEditing(null) }} onCancel={() => { setView('list'); setEditing(null) }} />
        )}
        {view === 'detail' && detailId && (
          <StudentDetails id={detailId} onBack={() => { setView('list'); setDetailId(null) }} onDeleted={() => { setView('list'); setDetailId(null) }} />
        )}
        {view === 'calc' && <MarksCalculator />}
        {view === 'counter' && <Counter />}
        {view === 'search' && <StudentSearch />}
      </main>
    </div>
  )
}
