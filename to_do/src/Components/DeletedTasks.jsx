// DeletedTasks.jsx
import { useState, useEffect } from "react";

function DeletedTasks({ username }) {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage for this user
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem(`tasks_${username}`)) || [];
    setTasks(savedTasks);
  }, [username]);

  // Permanently remove a task
  const removePermanently = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1); // remove from array
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  // Restore deleted task to pending
  const restoreTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "pending"; // move back to pending
    setTasks(newTasks);
    localStorage.setItem(`tasks_${username}`, JSON.stringify(newTasks));
  };

  const deletedTasks = tasks.filter(t => t.status === "deleted");

  return (
    <div>
      <h2>Deleted Tasks</h2>
      {deletedTasks.length === 0 ? (
        <p>No deleted tasks</p>
      ) : (
        <ul>
          {deletedTasks.map((t, i) => (
            <li key={i}>
              {t.text}{" "}
              <button onClick={() => restoreTask(tasks.indexOf(t))}>Restore</button>{" "}
              <button onClick={() => removePermanently(tasks.indexOf(t))}>Delete Permanently</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DeletedTasks;
