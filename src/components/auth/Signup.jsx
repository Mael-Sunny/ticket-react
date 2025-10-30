import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please enter both username and password.");
    } else if (password.length < 4) {
      setError("Password must be at least 4 characters.");
    } else {
      // Demo: save user data locally
      localStorage.setItem("registered_user", username);
      localStorage.setItem("registered_pass", password);
      localStorage.setItem("ticketapp_session", "demo_token");
      localStorage.setItem("username", username);
      navigate("/dashboard");
    }
  };

  return (
    <section className="auth-container">
      <h2>Sign Up</h2>

      <form onSubmit={handleSignup} className="signup-form">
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
          autoComplete="new-password"
        />

        <button type="submit" className="btn">Sign Up</button>
      </form>

      <p>
        Already have an account?{" "}
        <Link to="/auth/login">Log In</Link>
      </p>

      {error && <div className="error-message" role="alert">{error}</div>}
    </section>
  );
}
