import { useState } from 'react'
import './AddTodo.css'

function AddTodo({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  return (
    <form className="add-todo glass-card" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <span className="input-icon">📝</span>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="添加新的待办事项..."
          className="todo-input"
        />
      </div>
      <button type="submit" className="add-btn" disabled={!text.trim()}>
        <span className="btn-icon">+</span>
        <span className="btn-text">添加</span>
      </button>
    </form>
  )
}

export default AddTodo
