import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Users from './pages/Users'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <nav className="sidebar">
        <div className="logo">TaskApp</div>
        <ul className="nav-menu">
          <li><a href="/">Dashboard</a></li>
          <li><a href="/tasks">Tasks</a></li>
          <li><a href="/users">Users</a></li>
        </ul>
      </nav>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </main>
    </div>
  )
}
