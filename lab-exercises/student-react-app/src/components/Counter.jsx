import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div className="counter-card">
      <h2>Counter</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-actions">
        <button className="btn btn-outline" onClick={() => setCount(c => c - 1)}>Decrement</button>
        <button className="btn btn-outline" onClick={() => setCount(0)}>Reset</button>
        <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>Increment</button>
      </div>
    </div>
  )
}
