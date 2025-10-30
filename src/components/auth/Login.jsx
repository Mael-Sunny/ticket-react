import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo: hardcoded credentials
    if (username === "testuser" && password === "testpass") {
      localStorage.setItem("ticketapp_session", "demo_token");
      localStorage.setItem("username", username);
      navigate("/dashboard");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <section className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <label htmlFor="username">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          id="username"
          required
          autoComplete="username"
        />

        <label htmlFor="password">Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          id="password"
          required
          autoComplete="current-password"
        />

        <button type="submit" className="btn">Login</button>
      </form>

      <p>
        Don't have an account?{" "}
        <Link to="/auth/signup">Sign Up</Link>
      </p>

      {error && <div className="error-message" role="alert">{error}</div>}
    </section>
  );
}
