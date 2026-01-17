import React from 'react'

const TodoList = ({ tasks, dispatch }) => {
  return (
    <div className="container mt-5">

      {/* Heading */}
      <h3 className="text-center fw-bold mb-4">
        📋 Task List
      </h3>

      {/* Empty State */}
      {tasks.length === 0 ? (
        <div className="text-center p-4 border rounded-4 bg-light">
          <h5 className="text-muted">No tasks added yet</h5>
          <p className="mb-0">Start by adding a new task 🚀</p>
        </div>
      ) : (

        <div className="row justify-content-center">
          <div className="col-12 col-md-8">

            <ul className="list-group list-group-flush">

              {tasks.map((task, index) => (
                <li
                  key={index}
                  className="list-group-item mb-3 rounded-4 shadow-sm"
                >

                  {/* Title + Status */}
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0 fw-semibold">
                      {task.title}
                    </h5>

                    <span
                      className={`badge ${
                        task.status ? 'bg-success' : 'bg-warning text-dark'
                      }`}
                    >
                      {task.status ? 'Completed' : 'Pending'}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-muted mb-2">
                    {task.description}
                  </p>

                  {/* Date */}
                  <p className="small mb-3">
                    📅 <strong>Due:</strong> {task.dueDate || 'Not set'}
                  </p>

                  {/* Actions */}
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() =>
                        dispatch({ type: 'CHANGE_STATUS', payload: index })
                      }
                    >
                      Toggle Status
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() =>
                        dispatch({ type: 'DELETE_TASK', payload: index })
                      }
                    >
                      Delete
                    </button>
                  </div>

                </li>
              ))}

            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoList
