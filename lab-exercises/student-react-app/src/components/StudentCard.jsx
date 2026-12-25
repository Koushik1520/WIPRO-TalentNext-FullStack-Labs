export default function StudentCard({ student, onDelete, onEdit, onView }) {
  const handleDelete = (e) => {
    e.stopPropagation()
    if (window.confirm(`Delete student "${student.studentName}"?`)) {
      onDelete(student.studentId)
    }
  }

  return (
    <article className="card student-card" onClick={() => onView && onView(student.studentId)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onView(student.studentId)}>
      <div className="card-badge">
        {student.department ? student.department.substring(0, 2).toUpperCase() : 'ST'}
      </div>
      <div className="card-body">
        <h3 className="card-name">{student.studentName}</h3>
        <div className="card-meta">
          <span className="meta-item"><span className="meta-label">ID</span> {student.studentId}</span>
          <span className="meta-item"><span className="meta-label">Dept</span> {student.department}</span>
          <span className="meta-item"><span className="meta-label">Email</span> {student.email}</span>
        </div>
        <div className="marks-row">
          <span className="marks-label">Marks</span>
          <div className="marks-bar">
            <div
              className="marks-fill"
              style={{ width: `${Math.min(Math.max(student.marks, 0), 100)}%` }}
            />
          </div>
          <span className="marks-value">{student.marks}/100</span>
        </div>
        <div className="card-actions">
          {onEdit && (
            <button className="btn btn-sm btn-outline" onClick={(e) => { e.stopPropagation(); onEdit(student) }}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="btn btn-sm btn-danger" onClick={handleDelete}>
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
