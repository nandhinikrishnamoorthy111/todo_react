import { useState } from "react";

function Signup({ handleLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name) {
      alert("Please enter your name");
      return;
    }
    handleLogin(name); // logs in the user and loads previous tasks
  };

  return (
    <div className="signup-container">
      <h1>Enter your name</h1>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Signup;
