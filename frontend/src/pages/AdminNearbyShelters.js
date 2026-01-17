import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/admin-dashboard.css";

export default function AdminNearbyShelters() {
  const [shelters, setShelters] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    capacity: "",
    phone: "",
    status: "active",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadShelters();
    initializeMap();
  }, []);

  const loadShelters = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/shelters");
      setShelters(res.data.shelters || []);
    } catch (err) {
      setError("Failed to load shelters");
    } finally {
      setLoading(false);
    }
  };

  const initializeMap = () => {
    // Simple map initialization - you can enhance this with actual map library
    if (mapRef.current && !mapInstance.current) {
      mapRef.current.innerHTML = `
        <div style="width: 100%; height: 100%; background: #e0e0e0; display: flex; align-items: center; justify-content: center; border-radius: 4px;">
          <p style="color: #999;">Click on map to set shelter location</p>
        </div>
      `;
    }
  };

  const handleMapClick = (e) => {
    // Mock map click handler
    const lat = (Math.random() * 180 - 90).toFixed(6);
    const lng = (Math.random() * 360 - 180).toFixed(6);
    setFormData((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.name || !formData.latitude || !formData.longitude) {
      setError("Shelter name and location are required");
      return;
    }

    try {
      await API.post("/admin/shelters", {
        name: formData.name,
        address: formData.address,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        capacity: formData.capacity ? parseInt(formData.capacity) : null,
        phone: formData.phone,
        status: formData.status,
      });
      setSuccess("Shelter added successfully!");
      setFormData({
        name: "",
        address: "",
        latitude: "",
        longitude: "",
        capacity: "",
        phone: "",
        status: "active",
      });
      setShowForm(false);
      loadShelters();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add shelter");
    }
  };

  const handleDeleteShelter = async (shelterId) => {
    if (!window.confirm("Are you sure you want to delete this shelter?")) {
      return;
    }
    try {
      await API.delete(`/admin/shelters/${shelterId}`);
      loadShelters();
    } catch (err) {
      setError("Failed to delete shelter");
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <h1>Admin Panel</h1>
      </nav>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <button
            onClick={() => navigate("/admin")}
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              padding: "0.75rem 1rem",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "0.95rem",
              fontWeight: "600",
              marginBottom: "1rem",
            }}
            onMouseEnter={(e) => {
              e.target.style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = "1";
            }}
          >
            ← Back to Dashboard
          </button>
        </aside>

        <main className="admin-content">
          <div
            style={{
              background: "white",
              padding: "2rem",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Nearby Shelters</h2>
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
            {success && (
              <div
                style={{
                  background: "#efe",
                  color: "#060",
                  padding: "1rem",
                  borderRadius: "4px",
                  marginBottom: "1rem",
                }}
              >
                {success}
              </div>
            )}

            <div style={{ marginBottom: "2rem" }}>
              <button
                onClick={() => setShowForm(!showForm)}
                className="btn-primary"
              >
                {showForm ? "✕ Cancel" : "+ Add Shelter"}
              </button>
            </div>

            {showForm && (
              <div
                style={{
                  background: "#f9f9f9",
                  padding: "2rem",
                  borderRadius: "8px",
                  marginBottom: "2rem",
                }}
              >
                <h3 style={{ marginTop: 0 }}>Add New Shelter</h3>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: "600",
                        color: "#333",
                      }}
                    >
                      Shelter Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                      }}
                      placeholder="Shelter name"
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: "600",
                        color: "#333",
                      }}
                    >
                      Capacity
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      min="0"
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                      }}
                      placeholder="Number of people"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "0.5rem",
                      fontWeight: "600",
                      color: "#333",
                    }}
                  >
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                    }}
                    placeholder="Shelter address"
                  />
                </div>

                <div
                  ref={mapRef}
                  onClick={handleMapClick}
                  style={{
                    width: "100%",
                    height: "300px",
                    marginBottom: "1.5rem",
                    cursor: "pointer",
                    borderRadius: "4px",
                  }}
                />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: "600",
                        color: "#333",
                      }}
                    >
                      Latitude *
                    </label>
                    <input
                      type="number"
                      name="latitude"
                      value={formData.latitude}
                      onChange={handleChange}
                      step="0.000001"
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                      }}
                      placeholder="Latitude"
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: "600",
                        color: "#333",
                      }}
                    >
                      Longitude *
                    </label>
                    <input
                      type="number"
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleChange}
                      step="0.000001"
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                      }}
                      placeholder="Longitude"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "0.5rem",
                      fontWeight: "600",
                      color: "#333",
                    }}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                    }}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  style={{
                    width: "100%",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    border: "none",
                    padding: "0.75rem",
                    borderRadius: "4px",
                    fontSize: "1rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  Save Shelter
                </button>
              </div>
            )}

            {loading ? (
              <p>Loading shelters...</p>
            ) : (
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Shelter Name</th>
                      <th>Address</th>
                      <th>Capacity</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shelters.map((shelter) => (
                      <tr key={shelter.id}>
                        <td>{shelter.name}</td>
                        <td>{shelter.address || "N/A"}</td>
                        <td>{shelter.capacity || "N/A"}</td>
                        <td>{`${shelter.latitude.toFixed(
                          4
                        )}, ${shelter.longitude.toFixed(4)}`}</td>
                        <td>{shelter.status}</td>
                        <td>
                          <button className="btn-small">Edit</button>
                          <button
                            className="btn-small btn-danger"
                            onClick={() => handleDeleteShelter(shelter.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {shelters.length === 0 && (
                  <p
                    style={{
                      textAlign: "center",
                      padding: "2rem",
                      color: "#999",
                    }}
                  >
                    No shelters added yet
                  </p>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
