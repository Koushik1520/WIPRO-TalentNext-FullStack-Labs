import { useState } from 'react'

export function DataFetcher({ render, url }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  useState(() => {
    fetch(url)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
  }, [])
  return render({ data, loading })
}

export default function RenderPropsExample() {
  return (
    <div className="render-props-card">
      <h2>Render Props Example</h2>
      <DataFetcher url="http://localhost:8080/students" render={({ data, loading }) => (
        <div>
          {loading ? <p>Loading...</p> : (
            <ul className="render-list">
              {(data || []).slice(0, 5).map(s => <li key={s.studentId}>{s.studentName}</li>)}
            </ul>
          )}
        </div>
      )}
      />
    </div>
  )
}
