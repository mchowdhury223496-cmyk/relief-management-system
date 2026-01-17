import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/admin-dashboard.css";

export default function AdminApproveVolunteers() {
  const [pendingVolunteers, setPendingVolunteers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadPendingVolunteers();
  }, []);

  const loadPendingVolunteers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/volunteers?status=pending");
      setPendingVolunteers(res.data.volunteers || []);
    } catch (err) {
      setError("Failed to load pending requests");
    } finally {
      setLoading(false);
    }
  };

  const approveVolunteer = async (volunteerId) => {
    try {
      await API.patch(`/admin/volunteers/${volunteerId}`, { status: "active" });
      setPendingVolunteers((prev) => prev.filter((v) => v.id !== volunteerId));
    } catch (err) {
      setError("Failed to approve volunteer");
    }
  };

  const rejectVolunteer = async (volunteerId) => {
    try {
      await API.patch(`/admin/volunteers/${volunteerId}`, {
        status: "rejected",
      });
      setPendingVolunteers((prev) => prev.filter((v) => v.id !== volunteerId));
    } catch (err) {
      setError("Failed to reject volunteer");
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "rgba(255,255,255,0.3)",
            border: "1px solid white",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(255,255,255,0.5)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255,255,255,0.3)";
          }}
        >
          ← Back
        </button>
        <h1>Approve Volunteer Requests</h1>
      </nav>

      <div style={{ padding: "2rem" }}>
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          {error && (
            <div
              style={{
                background: "#fee",
                color: "#c00",
                padding: "1rem",
                borderRadius: "4px",
                marginBottom: "1rem",
              }}
            >
              {error}
            </div>
          )}

          {loading ? (
            <p>Loading pending requests...</p>
          ) : pendingVolunteers.length === 0 ? (
            <p style={{ textAlign: "center", color: "#999" }}>
              No pending volunteer requests
            </p>
          ) : (
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingVolunteers.map((v) => (
                    <tr key={v.id}>
                      <td>{v.name}</td>
                      <td>{v.email}</td>
                      <td>{v.phone || "N/A"}</td>
                      <td>{v.address || "N/A"}</td>
                      <td>
                        <button
                          onClick={() => approveVolunteer(v.id)}
                          style={{
                            background: "#28a745",
                            color: "white",
                            border: "none",
                            padding: "0.5rem 1rem",
                            borderRadius: "4px",
                            cursor: "pointer",
                            marginRight: "0.5rem",
                            transition: "background 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = "#20c997";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = "#28a745";
                          }}
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => rejectVolunteer(v.id)}
                          style={{
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            padding: "0.5rem 1rem",
                            borderRadius: "4px",
                            cursor: "pointer",
                            transition: "background 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = "#c82333";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = "#dc3545";
                          }}
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
