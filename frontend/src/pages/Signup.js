import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await API.post("/auth/signup", { name, email, password, role });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#87CEEB",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "fixed",
          top: 100,
          left: 20,
          padding: "8px 12px",
          cursor: "pointer",
          backgroundColor: "white",
          color: "#0f172a",
          border: "none",
          borderRadius: 4,
          fontSize: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 100,
          transition: "transform 0.2s ease",
          width: "40px",
          height: "40px",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.1)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
        }}
        title="Go back"
      >
        ←
      </button>
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          width: "100%",
          minHeight: "calc(100vh - 140px)",
        }}
      >
        <form
          onSubmit={submit}
          style={{
            maxWidth: 520,
            width: "100%",
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: 8,
            backdropFilter: "blur(10px)",
          }}
        >
          <h2
            style={{
              color: "black",
              textAlign: "center",
              marginBottom: 20,
              fontSize: "28px",
              fontWeight: "bold",
            }}
          >
            Join Our Movement
          </h2>
          <p
            style={{
              color: "black",
              textAlign: "center",
              marginBottom: 20,
              fontSize: "14px",
            }}
          >
            Be part of the Relief Management System
          </p>
          <div style={{ marginBottom: 8 }}>
            <label style={{ color: "black" }}>Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ color: "black" }}>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ color: "black" }}>Password</label>
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                style={{
                  width: "100%",
                  paddingRight: "50px",
                  padding: "8px 50px 8px 8px",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "8px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "white",
                  fontSize: "18px",
                  padding: "5px",
                  transition: "all 0.2s ease",
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.2)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                }}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ color: "black" }}>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="volunteer">Volunteer</option>
              <option value="supervisor">Supervisor</option>
            </select>
          </div>
          {error && <div style={{ color: "#fca5a5" }}>{error}</div>}
        </form>
      </div>
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#0f172a",
          padding: "16px 20px",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <button
          onClick={submit}
          style={{
            backgroundColor: "white",
            color: "#0f172a",
            padding: "12px 32px",
            border: "none",
            borderRadius: 4,
            fontWeight: "bold",
            cursor: "pointer",
            width: "100%",
            maxWidth: 520,
          }}
        >
          Create account
        </button>
      </div>
    </div>
  );
}
