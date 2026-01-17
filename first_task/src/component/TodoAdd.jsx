import React, { useState } from 'react'
import '../index.css'

const TodoAdd = ({ dispatch, hideForm }) => {

  const [task, setTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    status: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setTask({
      ...task,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    dispatch({ type: 'ADD_TASK', payload: task })

    setTask({
      title: '',
      description: '',
      dueDate: '',
      status: false
    })

    hideForm()
  }

  return (
    <div className="form-wrapper">
      <div className="task-card">

        <h2 className="form-title">➕ Add New Task</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={task.description}
              onChange={handleChange}
              placeholder="Enter task description"
            />
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              name="status"
              checked={task.status}
              onChange={handleChange}
            />
            <span>Mark as completed</span>
          </div>

          <button type="submit" className="btn-primary">
            Add Task
          </button>

        </form>
      </div>
    </div>
  )
}

export default TodoAdd
