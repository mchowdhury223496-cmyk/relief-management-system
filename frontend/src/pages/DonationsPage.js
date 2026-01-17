import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/admin-dashboard.css";

export default function DonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      setLoading(true);
      const res = await API.get("/donations");
      setDonations(res.data.donations || []);
    } catch (err) {
      setError("Failed to load donations");
      console.error(err);
    } finally {
      setLoading(false);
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
        <h1>Donations</h1>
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
          <h2 style={{ marginTop: 0, color: "#333", marginBottom: "1.5rem" }}>
            All Donations
          </h2>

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
            <p style={{ textAlign: "center", color: "#999" }}>
              Loading donations...
            </p>
          ) : donations.length === 0 ? (
            <p style={{ textAlign: "center", color: "#999" }}>
              No donations found
            </p>
          ) : (
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Donor Name</th>
                    <th>Donation</th>
                    <th>Event</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d) => (
                    <tr key={d.id}>
                      <td>{d.donor_name || "Anonymous"}</td>
                      <td>
                        {d.amount && d.amount > 0
                          ? `$${d.amount}`
                          : d.type || "In-kind"}
                      </td>
                      <td>{d.event_name || "N/A"}</td>
                      <td>
                        {d.created_at
                          ? new Date(d.created_at).toLocaleDateString()
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              Total Donations: {donations.length}
            </p>
            {donations.length > 0 && (
              <p style={{ color: "#667eea", fontWeight: "600" }}>
                Total Amount: $
                {donations
                  .reduce((sum, d) => sum + (d.amount || 0), 0)
                  .toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
