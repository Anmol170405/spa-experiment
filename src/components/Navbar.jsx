import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <h2 className="logo">SPA Lab</h2>
      <div className="nav-links">
        <NavLink to="/">Counter</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
      </div>
    </nav>
  )
}
