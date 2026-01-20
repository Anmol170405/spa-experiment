export default function CounterStats({ count }) {
  return (
    <div className="stat-card">
      <p className="stat-label">Current Count</p>
      <h1 className={count >= 0 ? 'stat-positive' : 'stat-negative'}>
        {count}
      </h1>
    </div>
  )
}
