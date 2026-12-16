import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState([])
  const [item, setItem] = useState('')

  const handleChange = (event) => {
    setItem(event.target.value)
  }

  const handleAddItem = () => {
    const trimmedItem = item.trim()
    if (trimmedItem !== '') {
      setList([...list, trimmedItem])
      setItem('')
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleAddItem()
    }
  }

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <div className="todo-input-group">
        <input
          type="text"
          value={item}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Nhập công việc cần làm..."
        />
        <button type="button" onClick={handleAddItem}>
          Add
        </button>
      </div>
      <ul className="todo-list">
        {list.map((todo, index) => (
          <li key={index} className="todo-item">
            {todo}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
