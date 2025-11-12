// CompletedTasks.jsx
import { useState, useEffect } from "react";

function CompletedTasks({ username }) {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage for this user
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem(`tasks_${username}`)) || [];
    setTasks(savedTasks);
  }, [username]);

  // Optional: move back to pending (undo complete)
  const markPending = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "pending";
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  // Optional: delete completed task
  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "deleted";
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  const completedTasks = tasks.filter(t => t.status === "completed");

  return (
    <div>
      <h2>Completed Tasks</h2>
      {completedTasks.length === 0 ? (
        <p>No completed tasks</p>
      ) : (
        <ul>
          {completedTasks.map((t, i) => (
            <li key={i}>
              {t.text}{" "}
              <button onClick={() => markPending(tasks.indexOf(t))}>Undo</button>{" "}
              <button onClick={() => deleteTask(tasks.indexOf(t))}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CompletedTasks;
