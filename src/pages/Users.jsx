import { useEffect, useState } from 'react'

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    // Lynq will detect these API calls
    fetch('/api/users').then(r => r.json()).then(data => setUsers(data))
  }, [])

  const handleInviteUser = () => {
    fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: '', name: '' })
    }).then(r => r.json()).then(() => {
      fetch('/api/users').then(r => r.json()).then(data => setUsers(data))
    })
  }

  const handleDeleteUser = (userId) => {
    fetch(`/api/users/${userId}`, { method: 'DELETE' })
      .then(() => fetch('/api/users').then(r => r.json()).then(data => setUsers(data)))
  }

  return (
    <div className="page">
      <h1>Users</h1>
      <div className="controls">
        <input type="text" placeholder="Search users..." />
        <button className="btn-primary">Invite User</button>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>Admin</td>
            <td><span className="badge active">Active</span></td>
            <td>2025-01-15</td>
          </tr>
          <tr>
            <td>Jane Smith</td>
            <td>jane@example.com</td>
            <td>Manager</td>
            <td><span className="badge active">Active</span></td>
            <td>2025-02-20</td>
          </tr>
          <tr>
            <td>Bob Wilson</td>
            <td>bob@example.com</td>
            <td>Member</td>
            <td><span className="badge inactive">Inactive</span></td>
            <td>2025-03-10</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
