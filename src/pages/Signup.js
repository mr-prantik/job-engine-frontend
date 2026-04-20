import { useState } from "react";
import axios from "axios";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/register", {
      email,
      password,
    });

    localStorage.setItem("userId", res.data._id);
    window.location.href = "/dashboard";
  };

  return (
    <div className="center-container">
      <div className="card">
        <h2 style={{ marginBottom: "20px" }}>Signup</h2>

        <input
          className="input"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="button" onClick={handleSignup}>
          Signup
        </button>
      </div>
    </div>
  );
};

export default Signup;