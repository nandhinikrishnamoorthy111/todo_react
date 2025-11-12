function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#ddd", marginBottom: "20px" }}>
      <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
        <li>Home</li>
        <li>Profile</li>
        <li>Settings</li>
        <li>About</li>
      </ul>
    </nav>
  );
}

export default Navbar;
