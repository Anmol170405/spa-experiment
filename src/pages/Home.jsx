import { useState } from 'react'
import CounterStats from '../components/CounterStats'
import CounterControls from '../components/CounterControls'

export default function Home() {
  const [count, setCount] = useState(0)
  const [steps, setSteps] = useState(1)

  const increase = () => setCount(count + steps)
  const decrease = () => setCount(count - steps)
  const reset = () => setCount(0)

  return (
    <main className="main-content">
      <CounterStats count={count} />
      <CounterControls
        steps={steps}
        setSteps={setSteps}
        increase={increase}
        decrease={decrease}
        reset={reset}
      />
    </main>
  )
}
