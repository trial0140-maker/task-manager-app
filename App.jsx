import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Load tasks from local storage
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Failed to load tasks:', error);
      }
    }
  }, []);

  // Save tasks to local storage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now().toString(),
      title: inputValue.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="app">
      <div className="app-header">
        <h1>📝 Task Manager</h1>
      </div>

      <form onSubmit={addTask} className="task-input-container">
        <input
          type="text"
          className="task-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>🎯 No tasks yet. Add one to get started!</p>
        </div>
      ) : (
        <>
          <div className="tasks-container">
            {tasks.map(task => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />
                <span className="task-text">{task.title}</span>
                <div className="task-actions">
                  <button
                    className="task-btn delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="stats">
            <div>
              <div className="stat-number">{tasks.length}</div>
              <div className="stat-label">Total</div>
            </div>
            <div>
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Done</div>
            </div>
            <div>
              <div className="stat-number">{tasks.length - completedCount}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
