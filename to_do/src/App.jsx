// App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./Components/Signup";
import Sidebar from "./Components/Sidebar";
import AllTasks from "./Components/AllTasks";
import PendingTasks from "./Components/PendingTasks";
import CompletedTasks from "./Components/CompletedTasks";
import DeletedTasks from "./Components/DeletedTasks";
import "./index.css";

function App() {
  const [currentUser, setCurrentUser] = useState("");

  const handleLogin = (name) => {
    setCurrentUser(name);
  };

  return (
    <Router>
      {currentUser ? (
        <div style={{ display: "flex" }}>
          <Sidebar />
          <div style={{ flex: 1, padding: "20px" }}>
            <Routes>
              <Route path="/" element={<Navigate to="/all" />} />
              <Route path="/all" element={<AllTasks username={currentUser} />} />
              <Route path="/pending" element={<PendingTasks username={currentUser} />} />
              <Route path="/completed" element={<CompletedTasks username={currentUser} />} />
              <Route path="/deleted" element={<DeletedTasks username={currentUser} />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Signup handleLogin={handleLogin} />
      )}
    </Router>
  );
}

export default App;
