import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: "block",
    margin: "10px 0",
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: "none",
    color: "#333"
  });

  return (
    <div
      className="sidebar"
      style={{ width: "200px", background: "#eee", padding: "20px", height: "100vh" }}
    >
      <h2>Tasks</h2>
      <NavLink to="/all" style={linkStyle}>
        All Tasks
      </NavLink>
      <NavLink to="/pending" style={linkStyle}>
        Pending Tasks
      </NavLink>
      <NavLink to="/completed" style={linkStyle}>
        Completed Tasks
      </NavLink>
      <NavLink to="/deleted" style={linkStyle}>
        Deleted Tasks
      </NavLink>
    </div>
  );
}

export default Sidebar;
