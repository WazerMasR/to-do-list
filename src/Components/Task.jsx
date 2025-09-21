import React from 'react'

const Task = ({ task, done, toggleTask, deleteTask }) => {
    return (
        <div className={`task-item ${task.done ? "done" : ""}`}>
            <div className="task-text">
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <span className={`status ${task.done ? "status-done" : "status-progress"}`}>
                    {task.done ? "✅ Task Done" : "⏳ In Progress"}
                </span>
            </div>

            <div className="task-actions">
                <button className="toggle-btn" onClick={() => toggleTask(task.id)}>
                    {task.done ? "Mark Incomplete" : "Mark Complete"}
                </button>
                <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                >
                    🗑 Delete
                </button>
            </div>
        </div >
    )
}

export default Task
