import { useState, useEffect, useMemo } from 'react'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import FilterBar from './components/FilterBar'
import Stats from './components/Stats'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos')
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error)
      return []
    }
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error)
    }
  }, [todos])

  const addTodo = (text) => {
    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        createdAt: Date.now()
      }
    ])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = useMemo(() => todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  }), [todos, filter])

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  }), [todos])

  return (
    <div className="app">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="container">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">✨</span>
            待办事项
          </h1>
          <p className="subtitle">高效管理每一天</p>
        </header>

        <AddTodo onAdd={addTodo} />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          onClearCompleted={clearCompleted}
          hasCompleted={stats.completed > 0}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          setTodos={setTodos}
        />

        <Stats stats={stats} />
      </div>
    </div>
  )
}

export default App
