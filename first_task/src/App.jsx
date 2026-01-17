import React, { useEffect, useReducer, useState } from 'react'
import TodoAdd from './component/TodoAdd'
import TodoList from './component/TodoList'
import { Suspense } from 'react'
import '../src/App.css'

const reducer = (state, action) => {

  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((ele, i) => i !== action.payload)
      }

    case 'CHANGE_STATUS':
      return {
        ...state,
        tasks: state.tasks.map((task, i) =>
          i === action.payload
            ? { ...task, status: !task.status }
            : task
        )
      }

    default:
      return state
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, {
    tasks: []
  })

  const [addForm, setForm] = useState(false)

  function showForm() {
    setForm(true)
  }

  function hideForm() {
    setForm(false)
  }

  return (
    <div>
      <h2>ToDo Task List</h2>

      {addForm ? (
        <TodoAdd dispatch={dispatch} hideForm={hideForm} />
      ) : (
        <button onClick={showForm}>Add Task</button>
      )}

      <TodoList tasks={state.tasks} dispatch={dispatch} />
    </div>
  )
}


export default App
