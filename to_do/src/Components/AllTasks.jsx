// AllTasks.jsx
import { useState, useEffect } from "react";

function AllTasks({ username }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`tasks_${username}`)) || [];
    setTasks(saved);
  }, [username]);

  return (
    <div>
      <h2>All Tasks</h2>
      <ul>
        {tasks.filter(t => t.status !== "deleted").map((t, i) => (
          <li key={i}>
            {t.text} {t.status === "completed" && "✅"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AllTasks;
