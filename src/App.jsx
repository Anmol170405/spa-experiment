import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Counter from './pages/Counter'
import Users from './pages/Users'
import Feedback from './pages/Feedback'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="page-area">
          <Routes>
            <Route path="/" element={<Counter />} />
            <Route path="/users" element={<Users />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
