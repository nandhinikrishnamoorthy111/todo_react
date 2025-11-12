import { useState, useEffect } from "react";

function TodoList({ username, initialTasks }) {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState(initialTasks || []);
  const [editIndex, setEditIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("all"); // Navbar tab

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(`tasks_${username}`, JSON.stringify(tasks));
  }, [tasks, username]);

  const addTask = () => {
    if (!taskInput) return;
    setTasks([...tasks, { text: taskInput, status: "pending" }]);
    setTaskInput("");
  };

  const startEdit = (index) => {
    setTaskInput(tasks[index].text);
    setEditIndex(index);
  };

  const saveEdit = () => {
    const updatedTasks = [...tasks];
    updatedTasks[editIndex].text = taskInput;
    setTasks(updatedTasks);
    setEditIndex(null);
    setTaskInput("");
  };

  const markComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status = "completed";
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status = "deleted";
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((t) => {
    if (activeTab === "all") return t.status !== "deleted";
    return t.status === activeTab;
  });

  return (
    <div className="todo-container">
      <h2>{username}'s Tasks</h2>

      <input
        type="text"
        placeholder="Enter a task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />
      {editIndex !== null ? (
        <button onClick={saveEdit}>Save</button>
      ) : (
        <button onClick={addTask}>Add Task</button>
      )}

      {/* Navbar */}
      <div className="navbar" style={{ marginTop: "20px" }}>
        {["all", "pending", "completed", "deleted"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              marginRight: "10px",
              fontWeight: activeTab === tab ? "bold" : "normal"
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)} Task
          </button>
        ))}
      </div>

      <ul style={{ marginTop: "20px" }}>
        {filteredTasks.map((t, i) => (
          <li key={i}>
            {t.text}{" "}
            {t.status === "pending" && (
              <>
                <button onClick={() => startEdit(i)}>Edit</button>{" "}
                <button onClick={() => markComplete(i)}>Complete</button>{" "}
                <button onClick={() => deleteTask(i)}>Delete</button>
              </>
            )}
            {t.status === "completed" && <span>✅</span>}
            {t.status === "deleted" && <span>🗑️</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
