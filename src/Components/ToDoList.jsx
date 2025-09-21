import React, { useState } from 'react'
import Task from './Task';
import './to-do-list.css';

const ToDoList = () => {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState({ title: "", description: "" });

    // Add New Task
    const addTask = () => {
        if (text.title.trim() === "") return;

        const task = {
            id: Date.now(),
            title: text.title.trim(),
            description: text.description.trim(),
            done: false
        };

        setTasks([...tasks, task]);
        setText({ title: "", description: "" });
    };


    // Change task from NotComplete to Complete
    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) => (
                task.id === id ? { ...task, done: !task.done } : task
            ))
        )
    }



    // Delete Task
    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id))
    }



    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.done).length;

    return (
        <div className='todo-container'>
            <h1>📝 To-Do List</h1>
            <div className="input-group">
                <input
                    type="text"
                    placeholder="Task Title"
                    value={text.title}
                    onChange={(e) => {
                        setText({ ...text, title: e.target.value })
                    }} />


                <input
                    type="text"
                    placeholder="Task Description"
                    value={text.description}
                    onChange={(e) =>
                        setText({ ...text, description: e.target.value })
                    }
                />

                <button className='add-btn'
                    onClick={addTask}>
                    Add Task
                </button>
            </div>


            <div className="summary">
                {tasks.length === 0 ? (
                    <p className="empty">🚀 No tasks yet, start by adding one!</p>
                ) : (
                    <p className="info">
                        📋 You have <span className="highlight">{tasks.length}</span> tasks,
                        <span className="highlight success"> {tasks.filter((task) => task.done).length}</span> completed ✅
                    </p>
                )}
            </div>



            <div className="tasks-list">
                {tasks.map((task) => (
                    <Task
                        key={task.id}
                        task={task}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                    />
                ))}
            </div>
        </div>
    )
}

export default ToDoList
