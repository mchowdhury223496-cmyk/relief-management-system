import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./adminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(false);

  // Overview data
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDonations: 0,
    totalEvents: 0,
    totalVolunteers: 0,
  });

  // User management
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "user" });

  // Event management
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: "", description: "", date: "" });

  // Donation management
  const [donations, setDonations] = useState([]);

  // Announcements
  const [announcements, setAnnouncements] = useState([]);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: "", message: "" });

  // Volunteer tasks
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
      return;
    }
    const userData = JSON.parse(user);
    if (userData.role !== "admin") {
      navigate("/");
      return;
    }
    fetchAllData();
  }, [navigate]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, eventsRes, donationsRes, tasksRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/users"),
        API.get("/admin/events"),
        API.get("/admin/donations"),
        API.get("/admin/tasks"),
      ]);

      setStats(statsRes.data.stats || {});
      setUsers(usersRes.data.users || []);
      setEvents(eventsRes.data.events || []);
      setDonations(donationsRes.data.donations || []);
      setTasks(tasksRes.data.tasks || []);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  // User Management Functions
  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/users", newUser);
      alert("User created successfully");
      setNewUser({ name: "", email: "", password: "", role: "user" });
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating user");
    }
  };

  const handleBlockUser = async (userId) => {
    try {
      await API.put(`/admin/users/${userId}/block`);
      alert("User blocked");
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Error blocking user");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await API.delete(`/admin/users/${userId}`);
        alert("User deleted");
        fetchAllData();
      } catch (err) {
        console.error(err);
        alert("Error deleting user");
      }
    }
  };

  // Event Management Functions
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/events", newEvent);
      alert("Event created successfully");
      setNewEvent({ title: "", description: "", date: "" });
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating event");
    }
  };

  const handleCloseEvent = async (eventId) => {
    try {
      await API.put(`/admin/events/${eventId}`, { status: "closed" });
      alert("Event closed");
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Error closing event");
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await API.delete(`/admin/events/${eventId}`);
        alert("Event deleted");
        fetchAllData();
      } catch (err) {
        console.error(err);
        alert("Error deleting event");
      }
    }
  };

  // Donation Management Functions
  const handleApproveDonation = async (donationId) => {
    try {
      await API.put(`/admin/donations/${donationId}`, { status: "approved" });
      alert("Donation approved");
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Error approving donation");
    }
  };

  const handleRejectDonation = async (donationId) => {
    try {
      await API.put(`/admin/donations/${donationId}`, { status: "rejected" });
      alert("Donation rejected");
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Error rejecting donation");
    }
  };

  // Announcement Functions
  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/announcements", newAnnouncement);
      alert("Announcement created");
      setNewAnnouncement({ title: "", message: "" });
      fetchAllData();
    } catch (err) {
      console.error(err);
      alert("Error creating announcement");
    }
  };

  const getSidebarButtonStyle = (tab) => ({
    backgroundColor: activeTab === tab ? "#667eea" : "transparent",
    color: activeTab === tab ? "#fff" : "#333",
    borderLeft: activeTab === tab ? "4px solid #764ba2" : "none",
  });

  return (
    <div className="admin-dashboard-container">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <button 
            onClick={() => navigate("/")} 
            className="back-button"
            title="Go back to home"
          >
            ← Back
          </button>
          <h3>⚙️ Admin Panel</h3>
        </div>
        {["overview", "users", "events", "donations", "tasks", "announcements", "reports"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={getSidebarButtonStyle(tab)}
            className={activeTab === tab ? "sidebar-btn active" : "sidebar-btn"}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="admin-content">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="content-section">
            <div className="section-header">
              <h2>📊 Dashboard Overview</h2>
              <p>System statistics and metrics</p>
            </div>
            <div className="overview-cards">
              <div className="overview-card">
                <div className="card-icon">👥</div>
                <h3>Total Users</h3>
                <p className="card-value">{stats.totalUsers || 0}</p>
              </div>
              <div className="overview-card">
                <div className="card-icon">💰</div>
                <h3>Total Donations</h3>
                <p className="card-value">${stats.totalDonations || 0}</p>
              </div>
              <div className="overview-card">
                <div className="card-icon">📅</div>
                <h3>Active Events</h3>
                <p className="card-value">{stats.totalEvents || 0}</p>
              </div>
              <div className="overview-card">
                <div className="card-icon">🤝</div>
                <h3>Volunteers</h3>
                <p className="card-value">{stats.totalVolunteers || 0}</p>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="content-section">
            <div className="section-header">
              <h2>👥 User Management</h2>
              <p>Manage system users and roles</p>
            </div>

            <form onSubmit={handleCreateUser} className="form-container">
              <h3>Create New User</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="Enter email"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    placeholder="Enter password"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option value="user">User</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="supervisor">Supervisor</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary">
                Create User
              </button>
            </form>

            <div className="table-container">
              <h3>User List</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>{user.blocked ? "🚫 Blocked" : "✅ Active"}</td>
                      <td>
                        <button
                          className="btn-action danger"
                          onClick={() => handleBlockUser(user.id)}
                        >
                          {user.blocked ? "Unblock" : "Block"}
                        </button>
                        <button
                          className="btn-action delete"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === "events" && (
          <div className="content-section">
            <div className="section-header">
              <h2>📅 Event Management</h2>
              <p>Create, update, and manage events</p>
            </div>

            <form onSubmit={handleCreateEvent} className="form-container">
              <h3>Create New Event</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Event Title</label>
                  <input
                    type="text"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    placeholder="Enter event title"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Event Date</label>
                  <input
                    type="datetime-local"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  placeholder="Enter event description"
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Create Event
              </button>
            </form>

            <div className="table-container">
              <h3>Events List</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event) => (
                    <tr key={event.id}>
                      <td>{event.id}</td>
                      <td>{event.title}</td>
                      <td>{event.description?.substring(0, 50)}...</td>
                      <td>{event.date ? new Date(event.date).toLocaleDateString() : "N/A"}</td>
                      <td>
                        <button
                          className="btn-action danger"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Donations Tab */}
        {activeTab === "donations" && (
          <div className="content-section">
            <div className="section-header">
              <h2>💰 Donation Management</h2>
              <p>Approve, reject, and allocate donations</p>
            </div>

            <div className="table-container">
              <h3>Pending Donations</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Donor</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation.id}>
                      <td>{donation.id}</td>
                      <td>{donation.donor_name || "Anonymous"}</td>
                      <td>
                        {donation.type === "money" ? `$${donation.amount}` : donation.item_name}
                      </td>
                      <td>{donation.type}</td>
                      <td>{donation.event_id || "General"}</td>
                      <td>
                        <span className={`status-badge ${donation.status}`}>
                          {donation.status}
                        </span>
                      </td>
                      <td>{new Date(donation.created_at).toLocaleDateString()}</td>
                      <td>
                        {donation.status === "pending" && (
                          <>
                            <button
                              className="btn-action success"
                              onClick={() => handleApproveDonation(donation.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn-action danger"
                              onClick={() => handleRejectDonation(donation.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="content-section">
            <div className="section-header">
              <h2>📋 Volunteer Task Management</h2>
              <p>Assign and track volunteer tasks</p>
            </div>

            <div className="table-container">
              <h3>Active Tasks</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Task</th>
                    <th>Volunteer</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th>Assigned Date</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: "center" }}>
                        No tasks assigned
                      </td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task.id}>
                        <td>{task.id}</td>
                        <td>{task.description}</td>
                        <td>{task.volunteer_name}</td>
                        <td>{task.event_id}</td>
                        <td>
                          <span className={`status-badge ${task.status}`}>
                            {task.status}
                          </span>
                        </td>
                        <td>{new Date(task.assigned_at).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Announcements Tab */}
        {activeTab === "announcements" && (
          <div className="content-section">
            <div className="section-header">
              <h2>📢 Announcements & Notifications</h2>
              <p>Create announcements for all users</p>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="form-container">
              <h3>Create Announcement</h3>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) =>
                    setNewAnnouncement({ ...newAnnouncement, title: e.target.value })
                  }
                  placeholder="Announcement title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  value={newAnnouncement.message}
                  onChange={(e) =>
                    setNewAnnouncement({ ...newAnnouncement, message: e.target.value })
                  }
                  placeholder="Announcement message"
                  required
                  rows="4"
                />
              </div>
              <button type="submit" className="btn-primary">
                Publish Announcement
              </button>
            </form>

            <div className="table-container">
              <h3>Recent Announcements</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Message</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {announcements.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: "center" }}>
                        No announcements yet
                      </td>
                    </tr>
                  ) : (
                    announcements.map((ann) => (
                      <tr key={ann.id}>
                        <td>{ann.id}</td>
                        <td>{ann.title}</td>
                        <td>{ann.message.substring(0, 50)}...</td>
                        <td>{new Date(ann.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === "reports" && (
          <div className="content-section">
            <div className="section-header">
              <h2>📈 Reports & Analytics</h2>
              <p>System performance and activity reports</p>
            </div>

            <div className="reports-grid">
              <div className="report-card">
                <h3>Donation Summary</h3>
                <p className="stat">
                  Total: <strong>${stats.totalDonations || 0}</strong>
                </p>
                <p className="stat">
                  Approved:{" "}
                  <strong>
                    {donations.filter((d) => d.status === "approved").length}
                  </strong>
                </p>
                <p className="stat">
                  Pending:{" "}
                  <strong>
                    {donations.filter((d) => d.status === "pending").length}
                  </strong>
                </p>
              </div>

              <div className="report-card">
                <h3>User Statistics</h3>
                <p className="stat">
                  Total Users: <strong>{stats.totalUsers || 0}</strong>
                </p>
                <p className="stat">
                  Volunteers: <strong>{stats.totalVolunteers || 0}</strong>
                </p>
                <p className="stat">
                  Active Events: <strong>{stats.totalEvents || 0}</strong>
                </p>
              </div>

              <div className="report-card">
                <h3>Event Status</h3>
                <p className="stat">
                  Active:{" "}
                  <strong>
                    {events.filter((e) => e.status === "active").length}
                  </strong>
                </p>
                <p className="stat">
                  Closed:{" "}
                  <strong>
                    {events.filter((e) => e.status === "closed").length}
                  </strong>
                </p>
              </div>

              <div className="report-card">
                <h3>Task Status</h3>
                <p className="stat">
                  Pending:{" "}
                  <strong>
                    {tasks.filter((t) => t.status === "pending").length}
                  </strong>
                </p>
                <p className="stat">
                  Completed:{" "}
                  <strong>
                    {tasks.filter((t) => t.status === "completed").length}
                  </strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
