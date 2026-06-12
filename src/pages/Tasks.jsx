import { useEffect, useState } from 'react'

export default function Tasks() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    // Lynq will detect these API calls
    fetch('/api/tasks').then(r => r.json()).then(data => setTasks(data))
  }, [])

  const handleCreateTask = (e) => {
    e.preventDefault()
    fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '', description: '' })
    }).then(r => r.json()).then(() => {
      fetch('/api/tasks').then(r => r.json()).then(data => setTasks(data))
    })
  }

  const handleDeleteTask = (taskId) => {
    fetch(`/api/tasks/${taskId}`, { method: 'DELETE' })
      .then(() => fetch('/api/tasks').then(r => r.json()).then(data => setTasks(data)))
  }

  return (
    <div className="page">
      <h1>Tasks</h1>
      <div className="controls">
        <input type="text" placeholder="Task title..." />
        <select>
          <option>Priority: All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button className="btn-primary">Create Task</button>
      </div>

      <div className="task-list">
        <div className="task-item">
          <div className="task-header">
            <h3>Design homepage mockup</h3>
            <span className="priority high">High</span>
          </div>
          <p className="task-description">Create UI mockups for the new landing page</p>
          <div className="task-meta">
            <span>Assigned to: John Doe</span>
            <span>Due: 2026-06-20</span>
          </div>
        </div>

        <div className="task-item">
          <div className="task-header">
            <h3>Database optimization</h3>
            <span className="priority medium">Medium</span>
          </div>
          <p className="task-description">Optimize slow queries in user dashboard</p>
          <div className="task-meta">
            <span>Assigned to: Jane Smith</span>
            <span>Due: 2026-06-25</span>
          </div>
        </div>
      </div>
    </div>
  )
}
