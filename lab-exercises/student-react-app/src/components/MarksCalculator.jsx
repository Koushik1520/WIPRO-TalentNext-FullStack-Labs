import { useState } from 'react'

const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Computer']

export default function MarksCalculator() {
  const [marks, setMarks] = useState(SUBJECTS.map(() => ''))
  const [result, setResult] = useState(null)

  const handleChange = (idx, e) => {
    const next = [...marks]
    next[idx] = e.target.value
    setMarks(next)
    setResult(null)
  }

  const calculate = () => {
    const nums = marks.map(m => Number(m))
    if (nums.some(n => isNaN(n) || n < 0 || n > 100)) {
      setResult({ error: 'Enter valid marks (0-100) for all subjects' })
      return
    }
    const total = nums.reduce((a, b) => a + b, 0)
    const avg = total / nums.length
    const status = avg >= 40 ? 'Pass' : 'Fail'
    setResult({ total, avg, status })
  }

  return (
    <div className="calculator-card">
      <h2>Marks Calculator</h2>
      <p>Enter marks for each subject to calculate total, average, and result.</p>
      <div className="marks-grid">
        {SUBJECTS.map((subj, i) => (
          <div className="form-group" key={subj}>
            <label>{subj}</label>
            <input
              type="number"
              min="0"
              max="100"
              value={marks[i]}
              onChange={(e) => handleChange(i, e)}
              placeholder="0"
            />
          </div>
        ))}
      </div>
      <div className="calc-actions">
        <button className="btn btn-primary" onClick={calculate}>Calculate</button>
        <button className="btn btn-outline" onClick={() => { setMarks(SUBJECTS.map(() => '')); setResult(null) }}>Reset</button>
      </div>
      {result && (
        <div className={`result-card ${result.error ? 'error' : 'success'}`}>
          {result.error ? result.error : (
            <>
              <div className="result-row"><span>Total:</span> <strong>{result.total}</strong></div>
              <div className="result-row"><span>Average:</span> <strong>{result.avg.toFixed(2)}</strong></div>
              <div className="result-row"><span>Status:</span> <strong className={result.status === 'Pass' ? 'pass' : 'fail'}>{result.status}</strong></div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
