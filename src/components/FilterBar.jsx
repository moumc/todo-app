import './FilterBar.css'

function FilterBar({ filter, setFilter, onClearCompleted, hasCompleted }) {
  const filters = [
    { key: 'all', label: '全部' },
    { key: 'active', label: '进行中' },
    { key: 'completed', label: '已完成' },
  ]

  return (
    <div className="filter-bar glass-card">
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {hasCompleted && (
        <button className="clear-btn" onClick={onClearCompleted}>
          清除已完成
        </button>
      )}
    </div>
  )
}

export default FilterBar
