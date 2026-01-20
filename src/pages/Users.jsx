import { useEffect, useState } from 'react'

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data.slice(0, 5)))
  }, [])

  return (
    <section className="page">
      <h2>API Users</h2>
      <div className="user-grid">
        {users.map(u => (
          <div key={u.id} className="user-card">
            <h4>{u.name}</h4>
            <p>{u.email}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
