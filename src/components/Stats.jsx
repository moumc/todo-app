import './Stats.css'

function Stats({ stats }) {
  return (
    <div className="stats glass-card">
      <div className="stat-item">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">总任务</span>
      </div>
      <div className="stat-divider"></div>
      <div className="stat-item">
        <span className="stat-value active">{stats.active}</span>
        <span className="stat-label">进行中</span>
      </div>
      <div className="stat-divider"></div>
      <div className="stat-item">
        <span className="stat-value completed">{stats.completed}</span>
        <span className="stat-label">已完成</span>
      </div>

      {stats.total > 0 && (
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(stats.completed / stats.total) * 100}%` }}
          ></div>
        </div>
      )}
    </div>
  )
}

export default Stats
