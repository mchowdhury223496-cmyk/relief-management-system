import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/admin-dashboard.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("adminActiveTab") || "dashboard";
  });
  const [volunteers, setVolunteers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [donations, setDonations] = useState([]);
  const [events, setEvents] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.role !== "admin") {
      navigate("/login");
    }
    loadStats();
    loadNotifications();

    // Load data for the active tab if it's not dashboard
    const savedTab = localStorage.getItem("adminActiveTab") || "dashboard";
    if (savedTab === "volunteers") loadVolunteers();
    else if (savedTab === "tasks") loadTasks();
    else if (savedTab === "donations") loadDonations();
    else if (savedTab === "events") loadEvents();
    else if (savedTab === "certificates") loadCertificates();
  }, [navigate]);

  const loadStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data.stats);
    } catch (err) {
      setError("Failed to load stats");
    }
  };

  const loadNotifications = async () => {
    try {
      const res = await API.get("/admin/notifications");
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Failed to load notifications");
    }
  };

  const loadVolunteers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/volunteers");
      setVolunteers(res.data.volunteers || []);
    } catch (err) {
      setError("Failed to load volunteers");
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/tasks");
      setTasks(res.data.tasks || []);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const loadDonations = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/donations");
      setDonations(res.data.donations || []);
    } catch (err) {
      setError("Failed to load donations");
    } finally {
      setLoading(false);
    }
  };

  const loadEvents = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/events");
      setEvents(res.data.events || []);
    } catch (err) {
      setError("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const loadCertificates = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/certificates");
      setCertificates(res.data.certificates || []);
    } catch (err) {
      setError("Failed to load certificates");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDonation = async (donationId) => {
    if (!window.confirm("Are you sure you want to delete this donation?")) {
      return;
    }
    try {
      await API.delete(`/admin/donations/${donationId}`);
      loadDonations(); // Reload the donations list
    } catch (err) {
      setError("Failed to delete donation");
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    localStorage.setItem("adminActiveTab", tab);
    setError(null);
    if (tab === "volunteers") loadVolunteers();
    else if (tab === "tasks") loadTasks();
    else if (tab === "donations") loadDonations();
    else if (tab === "events") loadEvents();
    else if (tab === "certificates") loadCertificates();
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <h1>Admin Panel</h1>
      </nav>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <button
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => handleTabChange("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={activeTab === "volunteers" ? "active" : ""}
            onClick={() => handleTabChange("volunteers")}
          >
            👥 Volunteers
          </button>
          <button
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => handleTabChange("tasks")}
          >
            ✓ Tasks
          </button>
          <button
            className={activeTab === "donations" ? "active" : ""}
            onClick={() => handleTabChange("donations")}
          >
            💰 Donations
          </button>
          <button
            className={activeTab === "events" ? "active" : ""}
            onClick={() => handleTabChange("events")}
          >
            📅 Events
          </button>
          <button
            className={activeTab === "nearby" ? "active" : ""}
            onClick={() => navigate("/admin/nearby-shelters")}
          >
            📍 Nearby Shelters
          </button>
          <button
            className={activeTab === "certificates" ? "active" : ""}
            onClick={() => handleTabChange("certificates")}
          >
            🏆 Certificates
          </button>
        </aside>

        <main className="admin-content">
          {error && <div className="error-message">{error}</div>}

          {activeTab === "dashboard" && (
            <div className="dashboard-stats">
              <h2>Dashboard Overview</h2>
              {stats && (
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Volunteers</h3>
                    <p className="stat-number">{stats.totalVolunteers}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p className="stat-number">{stats.completedTasks}</p>
                    <small>Completed</small>
                  </div>
                  <div className="stat-card">
                    <h3>Total Donations</h3>
                    <p className="stat-number">${stats.totalDonations}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Volunteer Hours</h3>
                    <p className="stat-number">{stats.totalVolunteerHours}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Events</h3>
                    <p className="stat-number">{stats.totalEvents}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Users</h3>
                    <p className="stat-number">{stats.totalUsers}</p>
                  </div>
                </div>
              )}

              <div style={{ marginTop: "3rem" }}>
                <h2 style={{ marginBottom: "1.5rem" }}>📢 Recent Activities</h2>
                <div
                  style={{
                    background: "white",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    maxHeight: "400px",
                    overflowY: "auto",
                  }}
                >
                  {notifications.length > 0 ? (
                    <div>
                      {notifications.map((notif, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: "1rem",
                            borderBottom:
                              idx < notifications.length - 1
                                ? "1px solid #f0f0f0"
                                : "none",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "1rem",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "1.5rem",
                              minWidth: "2rem",
                              textAlign: "center",
                            }}
                          >
                            {notif.type === "donation" && "💰"}
                            {notif.type === "volunteer" && "👥"}
                            {notif.type === "event" && "📅"}
                            {notif.type === "task" && "✓"}
                            {notif.type === "shelter" && "📍"}
                            {notif.type === "certificate" && "🏆"}
                          </div>
                          <div style={{ flex: 1 }}>
                            <p
                              style={{
                                margin: "0 0 0.25rem 0",
                                fontWeight: "600",
                                color: "#333",
                              }}
                            >
                              {notif.message}
                            </p>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "0.85rem",
                                color: "#999",
                              }}
                            >
                              {new Date(notif.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: "2rem",
                        textAlign: "center",
                        color: "#999",
                      }}
                    >
                      No recent activities
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "volunteers" && (
            <div className="volunteers-section">
              <h2>Volunteer Management</h2>
              <div className="button-group">
                <button
                  className="btn-primary"
                  onClick={() => navigate("/admin/add-volunteer")}
                >
                  + Add Volunteer
                </button>
                <button
                  className="btn-primary"
                  onClick={() => navigate("/admin/approve-volunteers")}
                >
                  ✓ Approve Requests
                </button>
              </div>
              {loading ? (
                <p>Loading volunteers...</p>
              ) : (
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Tasks</th>
                        <th>Hours</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {volunteers.map((v) => (
                        <tr key={v.id}>
                          <td>{v.name}</td>
                          <td>{v.email}</td>
                          <td>{v.phone}</td>
                          <td>{v.task_count || 0}</td>
                          <td>{v.total_hours || 0}</td>
                          <td>
                            <span
                              className={`badge ${
                                v.status === "active" ? "active" : "inactive"
                              }`}
                            >
                              {v.status}
                            </span>
                          </td>
                          <td>
                            <button className="btn-small">Edit</button>
                            <button className="btn-small btn-danger">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "tasks" && (
            <div className="tasks-section">
              <h2>Task Management</h2>
              <button
                className="btn-primary"
                onClick={() => navigate("/admin/add-task")}
              >
                + Create Task
              </button>
              {loading ? (
                <p>Loading tasks...</p>
              ) : (
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Description</th>
                        <th>Volunteer</th>
                        <th>Event</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Due Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tasks.map((t) => (
                        <tr key={t.id}>
                          <td>{t.description}</td>
                          <td>{t.volunteer_name || "Unassigned"}</td>
                          <td>{t.event_name || "N/A"}</td>
                          <td>
                            <span className={`badge priority-${t.priority}`}>
                              {t.priority}
                            </span>
                          </td>
                          <td>{t.status}</td>
                          <td>
                            {t.due_date
                              ? new Date(t.due_date).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <button className="btn-small">Edit</button>
                            <button className="btn-small btn-danger">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "donations" && (
            <div className="donations-section">
              {loading ? (
                <p>Loading donations...</p>
              ) : (
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Donor Name</th>
                        <th>Amount</th>
                        <th>Event</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donations.map((d) => (
                        <tr key={d.id}>
                          <td>{d.donor_name || "Anonymous"}</td>
                          <td>{d.amount > 0 ? `$${d.amount}` : d.type}</td>
                          <td>{d.event_name || "N/A"}</td>
                          <td>{new Date(d.created_at).toLocaleDateString()}</td>
                          <td>
                            <button className="btn-small">Edit</button>
                            <button
                              className="btn-small btn-danger"
                              onClick={() => handleDeleteDonation(d.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "events" && (
            <div className="events-section">
              <button
                className="btn-primary"
                onClick={() => navigate("/admin/create-event")}
              >
                + Create Event
              </button>
              {loading ? (
                <p>Loading events...</p>
              ) : (
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Event Name</th>
                        <th>Date</th>
                        <th>Location</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.map((e) => (
                        <tr key={e.id}>
                          <td>{e.name}</td>
                          <td>{new Date(e.date).toLocaleDateString()}</td>
                          <td>{e.location || "N/A"}</td>
                          <td>
                            <button className="btn-small">Edit</button>
                            <button className="btn-small btn-danger">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "certificates" && (
            <div className="certificates-section">
              <h2>Certificate Management</h2>
              <button
                className="btn-primary"
                onClick={() => navigate("/admin/issue-certificate")}
              >
                + Issue Certificate
              </button>
              {loading ? (
                <p>Loading certificates...</p>
              ) : (
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Volunteer</th>
                        <th>Title</th>
                        <th>Issue Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {certificates.map((c) => (
                        <tr key={c.id}>
                          <td>{c.volunteer_name}</td>
                          <td>{c.title}</td>
                          <td>{new Date(c.issue_date).toLocaleDateString()}</td>
                          <td>
                            <span
                              className={`badge ${
                                c.status === "issued" ? "success" : "danger"
                              }`}
                            >
                              {c.status}
                            </span>
                          </td>
                          <td>
                            <button className="btn-small">Download</button>
                            {c.status === "issued" && (
                              <button className="btn-small btn-danger">
                                Revoke
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
