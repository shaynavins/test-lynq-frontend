export default function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="metrics-grid">
        <div className="metric-card">
          <h3>Total Users</h3>
          <div className="metric-value">12</div>
        </div>
        <div className="metric-card">
          <h3>Active Tasks</h3>
          <div className="metric-value">24</div>
        </div>
        <div className="metric-card">
          <h3>Completed</h3>
          <div className="metric-value">18</div>
        </div>
      </div>
    </div>
  )
}
