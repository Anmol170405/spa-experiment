import { useState } from 'react'
import CounterStats from '../components/CounterStats'
import CounterControls from '../components/CounterControls'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section className="dashboard">
      <CounterStats count={count} />
      <CounterControls setCount={setCount} />
    </section>
  )
}
