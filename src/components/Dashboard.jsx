import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [username] = useState(localStorage.getItem("username") || "User");
  const [totalTickets] = useState(12);
  const [openTickets] = useState(5);
  const [resolvedTickets] = useState(7);

  useEffect(() => {
    if (!localStorage.getItem("ticketapp_session")) {
      navigate("/auth/login");
    }
  }, [navigate]);

  function logout() {
    localStorage.removeItem("ticketapp_session");
    localStorage.removeItem("username");
    navigate("/auth/login");
  }

  return (
    <main style={{ maxWidth: "1440px", margin: "auto" }}>
      <header>
        <h2>Welcome, {username}!</h2>
        <button onClick={logout} className="btn logout">Logout</button>
      </header>

      <section className="dashboard-stats">
        <div className="stat-box">
          <h3>Total Tickets</h3>
          <div className="stat-value">{totalTickets}</div>
        </div>

        <div className="stat-box status-open">
          <h3>Open Tickets</h3>
          <div className="stat-value">{openTickets}</div>
        </div>

        <div className="stat-box status-closed">
          <h3>Resolved Tickets</h3>
          <div className="stat-value">{resolvedTickets}</div>
        </div>
      </section>

      <nav className="dashboard-nav">
        <Link to="/tickets" className="btn">Manage Tickets</Link>
      </nav>

      <footer>
        Ticket Management App &copy; 2025
      </footer>
    </main>
  );
}
