import { useState } from 'react'

export default function Feedback() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Feedback submitted')
    setName('')
    setMsg('')
  }

  return (
    <section className="card">
      <h2>Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Your Name"
          required
        />
        <textarea
          value={msg}
          onChange={e => setMsg(e.target.value)}
          placeholder="Message"
          required
        />
        <button type="submit">Submit</button>
      </form>
    </section>
  )
}
