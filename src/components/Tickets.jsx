import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Tickets = () => {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState(
    JSON.parse(localStorage.getItem("tickets") || "[]")
  );
  const [form, setForm] = useState({
    title: "",
    status: "",
    description: "",
    priority: "",
  });
  const [editTicket, setEditTicket] = useState(null);
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("ticketapp_session")) {
      navigate("/auth/login");
    }
  }, [navigate]);

  const statusLabel = (status) => {
    if (status === "open") return "Open";
    if (status === "in_progress") return "In Progress";
    if (status === "closed") return "Closed";
    return status;
  };

  const validate = (form) => {
    const errs = [];
    if (!form.title) errs.push("Title is required.");
    if (!["open", "in_progress", "closed"].includes(form.status))
      errs.push("Status must be one of: open, in_progress, closed.");
    if (form.description && form.description.length > 255)
      errs.push("Description must be less than 255 characters.");
    if (form.priority && !["low", "medium", "high"].includes(form.priority))
      errs.push("Priority must be low, medium, or high.");
    return errs;
  };

  const createTicket = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (errs.length) return;

    const newTicket = { ...form, id: Date.now().toString() };
    const updatedTickets = [...tickets, newTicket];
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
    setSuccess("Ticket created successfully!");
    setForm({ title: "", status: "", description: "", priority: "" });
  };

  const startEdit = (ticket) => {
    setEditTicket({ ...ticket });
    setForm({ ...ticket });
    setErrors([]);
    setSuccess("");
  };

  const updateTicket = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (errs.length) return;

    const updatedTickets = tickets.map((t) =>
      t.id === editTicket.id ? { ...form, id: editTicket.id } : t
    );
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
    setSuccess("Ticket updated successfully!");
    setEditTicket(null);
    setForm({ title: "", status: "", description: "", priority: "" });
  };

  const cancelEdit = () => {
    setEditTicket(null);
    setForm({ title: "", status: "", description: "", priority: "" });
    setErrors([]);
    setSuccess("");
  };

  const deleteTicket = (id) => {
    if (window.confirm("Delete this ticket?")) {
      const updatedTickets = tickets.filter((t) => t.id !== id);
      setTickets(updatedTickets);
      localStorage.setItem("tickets", JSON.stringify(updatedTickets));
      setSuccess("Ticket deleted successfully!");
    }
  };

  return (
    <main style={{ maxWidth: "1440px", margin: "auto" }}>
      <h2>Ticket Management</h2>

      {success && (
        <div className="success-message" role="status">
          {success}
        </div>
      )}

      {errors.length > 0 && (
        <div className="error-message" role="alert">
          <ul>
            {errors.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <section className="ticket-form">
        <h3>{editTicket ? "Edit Ticket" : "Create New Ticket"}</h3>
        <form onSubmit={editTicket ? updateTicket : createTicket}>
          {editTicket && (
            <input type="hidden" value={editTicket.id} readOnly />
          )}

          <label htmlFor="title">Title*</label>
          <input
            type="text"
            id="title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <label htmlFor="status">Status*</label>
          <select
            id="status"
            required
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="">--Select--</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            maxLength="255"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          ></textarea>

          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="">--Select--</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button type="submit" className="btn">
            {editTicket ? "Update Ticket" : "Create Ticket"}
          </button>

          {editTicket && (
            <button
              type="button"
              className="btn cancel"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="ticket-list">
        <h3>Existing Tickets</h3>
        {tickets.length === 0 ? (
          <p>No tickets found.</p>
        ) : (
          <div className="tickets-grid">
            {tickets.map((t) => (
              <div key={t.id} className={`ticket-card status-${t.status}`}>
                <div className="ticket-header">
                  <span className="ticket-title">{t.title}</span>
                  <span className="ticket-status">{statusLabel(t.status)}</span>
                </div>
                {t.description && (
                  <div className="ticket-desc">{t.description}</div>
                )}
                {t.priority && (
                  <div className="ticket-priority">
                    Priority: {t.priority}
                  </div>
                )}
                <button
                  className="btn danger"
                  onClick={() => deleteTicket(t.id)}
                >
                  Delete
                </button>
                <button className="btn" onClick={() => startEdit(t)}>
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer>Ticket Management App &copy; 2025</footer>
    </main>
  );
};

export default Tickets;
