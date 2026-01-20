export default function CounterControls({ setCount }) {
  return (
    <div className="control-card">
      <button onClick={() => setCount(c => c + 1)}>➕ Increase</button>
      <button onClick={() => setCount(c => c - 1)}>➖ Decrease</button>
      <button className="reset" onClick={() => setCount(0)}>⟳ Reset</button>
    </div>
  )
}
