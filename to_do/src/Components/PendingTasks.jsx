// PendingTasks.jsx
import { useState, useEffect } from "react";

function PendingTasks({ username }) {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage for this user
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem(`tasks_${username}`)) || [];
    setTasks(savedTasks);
  }, [username]);

  // Function to mark task as completed
  const markComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "completed";
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  // Function to delete task
  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "deleted";
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  const pendingTasks = tasks.filter(t => t.status === "pending");

  return (
    <div>
      <h2>Pending Tasks</h2>
      {pendingTasks.length === 0 ? (
        <p>No pending tasks</p>
      ) : (
        <ul>
          {pendingTasks.map((t, i) => (
            <li key={i}>
              {t.text}{" "}
              <button onClick={() => markComplete(tasks.indexOf(t))}>Complete</button>{" "}
              <button onClick={() => deleteTask(tasks.indexOf(t))}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PendingTasks;
