import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);

  useEffect(() => {
    const tokenUser = localStorage.getItem("user");
    if (tokenUser) setUser(JSON.parse(tokenUser));

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  // Fetch notifications when on user dashboard
  useEffect(() => {
    if (location.pathname === "/user" && user) {
      fetchNotifications();
    }
  }, [location.pathname, user]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/user/notifications");
      setNotifications(res.data.notifications || []);
      const unread = (res.data.notifications || []).filter(
        (n) => !n.read_status
      ).length;
      setUnreadNotifications(unread);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const linkStyle = {
    margin: "0 12px",
    color: "#333",
    textDecoration: "none",
    transition: "all 0.3s ease",
    cursor: "pointer",
    display: "inline-block",
    fontSize: "14px",
    fontWeight: "500",
  };

  const handleLinkHover = (e, isEnter) => {
    if (isEnter) {
      e.target.style.color = "#667eea";
      e.target.style.transform = "translateY(-2px)";
    } else {
      e.target.style.color = "#333";
      e.target.style.transform = "translateY(0)";
    }
  };

  const buttonStyle = {
    margin: "0 8px",
    textDecoration: "none",
    transition: "all 0.3s ease",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    color: "#333",
    fontSize: "1rem",
    padding: "8px 12px",
    borderRadius: "6px",
  };

  const handleButtonHover = (e, isEnter) => {
    if (isEnter) {
      e.target.style.backgroundColor = "#f0f0f0";
      e.target.style.color = "#667eea";
    } else {
      e.target.style.backgroundColor = "transparent";
      e.target.style.color = "#333";
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        padding: "14px 24px",
        transition: "all 0.3s ease",
        background: "rgba(255,255,255,0.97)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        zIndex: 50,
        backdropFilter: "blur(10px)",
      }}
    >
      <Link
        to="/"
        style={{
          fontWeight: "700",
          color: "#111",
          textDecoration: "none",
          marginRight: 20,
          transition: "transform 0.2s ease",
          display: "inline-block",
        }}
        onMouseEnter={(e) => handleLinkHover(e, true)}
        onMouseLeave={(e) => handleLinkHover(e, false)}
      >
        RELIFY
      </Link>
      {location.pathname !== "/user" &&
        location.pathname !== "/volunteer" &&
        location.pathname !== "/supervisor" &&
        location.pathname !== "/admin" && (
          <>
            <Link
              to="/get-involved"
              style={linkStyle}
              onMouseEnter={(e) => handleLinkHover(e, true)}
              onMouseLeave={(e) => handleLinkHover(e, false)}
            >
              Get Involved
            </Link>
            <Link
              to="/about"
              style={linkStyle}
              onMouseEnter={(e) => handleLinkHover(e, true)}
              onMouseLeave={(e) => handleLinkHover(e, false)}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              style={linkStyle}
              onMouseEnter={(e) => handleLinkHover(e, true)}
              onMouseLeave={(e) => handleLinkHover(e, false)}
            >
              Contact Us
            </Link>
          </>
        )}
      <div style={{ marginLeft: "auto" }}>
        {!user &&
          location.pathname !== "/login" &&
          location.pathname !== "/signup" &&
          location.pathname !== "/user" && (
            <>
              <Link
                to="/login"
                style={{
                  backgroundColor: "#667eea",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontWeight: "600",
                  marginRight: "8px",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  display: "inline-block",
                  fontSize: "14px",
                  border: "none",
                  boxShadow: "0 4px 8px rgba(102, 126, 234, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#764ba2";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 6px 12px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#667eea";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 8px rgba(102, 126, 234, 0.3)";
                }}
              >
                Login
              </Link>
              <Link
                to="/signup"
                style={{
                  backgroundColor: "#667eea",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontWeight: "600",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  display: "inline-block",
                  fontSize: "14px",
                  border: "none",
                  boxShadow: "0 4px 8px rgba(102, 126, 234, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#764ba2";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 6px 12px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#667eea";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 8px rgba(102, 126, 234, 0.3)";
                }}
              >
                Signup
              </Link>
            </>
          )}
        {!user &&
          location.pathname === "/login" &&
          location.pathname !== "/user" && (
            <Link
              to="/signup"
              style={{
                backgroundColor: "#667eea",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "6px",
                fontWeight: "600",
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "inline-block",
                fontSize: "14px",
                border: "none",
                boxShadow: "0 4px 8px rgba(102, 126, 234, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#764ba2";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow =
                  "0 6px 12px rgba(102, 126, 234, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#667eea";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 8px rgba(102, 126, 234, 0.3)";
              }}
            >
              Signup
            </Link>
          )}
        {!user &&
          location.pathname === "/signup" &&
          location.pathname !== "/user" && (
            <Link
              to="/login"
              style={{
                backgroundColor: "#667eea",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "6px",
                fontWeight: "600",
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "inline-block",
                fontSize: "14px",
                border: "none",
                boxShadow: "0 4px 8px rgba(102, 126, 234, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#764ba2";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow =
                  "0 6px 12px rgba(102, 126, 234, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#667eea";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 8px rgba(102, 126, 234, 0.3)";
              }}
            >
              Login
            </Link>
          )}
        {user && (
          <>
            {user.role !== "admin" && location.pathname !== "/user" && (
              <button
                onClick={() => navigate("/user/donate")}
                style={{
                  backgroundColor: "#667eea",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  fontSize: "14px",
                  marginRight: "8px",
                  boxShadow: "0 4px 8px rgba(102, 126, 234, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#764ba2";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 6px 12px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#667eea";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 8px rgba(102, 126, 234, 0.3)";
                }}
              >
                Donate Now
              </button>
            )}
            {location.pathname === "/user" && (
              <button
                onClick={() => {
                  setShowNotificationPopup(!showNotificationPopup);
                  fetchNotifications();
                }}
                style={{
                  position: "relative",
                  fontSize: "1.5rem",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  transition: "all 0.3s ease",
                  marginRight: "8px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#f0f0f0";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                }}
                title="Notifications"
              >
                🔔
                {unreadNotifications > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-5px",
                      right: "-5px",
                      backgroundColor: "#ef4444",
                      color: "#fff",
                      borderRadius: "50%",
                      width: "22px",
                      height: "22px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: "bold",
                      boxShadow: "0 2px 6px rgba(239, 68, 68, 0.3)",
                    }}
                  >
                    {unreadNotifications}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#ef4444",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "6px",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontSize: "14px",
                boxShadow: "0 4px 8px rgba(239, 68, 68, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#dc2626";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 12px rgba(239, 68, 68, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#ef4444";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 8px rgba(239, 68, 68, 0.3)";
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* Notification Popup */}
      {showNotificationPopup && location.pathname === "/user" && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            right: "20px",
            width: "380px",
            maxHeight: "420px",
            backgroundColor: "#fff",
            borderRadius: "10px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 100,
            border: "1px solid #e5e7eb",
            overflow: "hidden",
            animation: "slideDown 0.3s ease",
          }}
        >
          <div
            style={{
              padding: "16px 18px",
              borderBottom: "2px solid #f0f0f0",
              fontWeight: "600",
              color: "#111",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
            }}
          >
            <span>Notifications</span>
            <button
              onClick={() => setShowNotificationPopup(false)}
              style={{
                background: "none",
                border: "none",
                fontSize: "1.2rem",
                cursor: "pointer",
                color: "#999",
                padding: "4px 8px",
                borderRadius: "4px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#f0f0f0";
                e.target.style.color = "#333";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#999";
              }}
            >
              ✕
            </button>
          </div>
          <div
            style={{
              maxHeight: "340px",
              overflowY: "auto",
            }}
          >
            {notifications.length === 0 ? (
              <div
                style={{
                  padding: "20px",
                  textAlign: "center",
                  color: "#666",
                }}
              >
                No notifications yet
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: "14px 16px",
                    borderBottom: "1px solid #f0f0f0",
                    backgroundColor: !n.read_status ? "#f0f7ff" : "#fff",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    borderLeft: !n.read_status
                      ? "3px solid #667eea"
                      : "3px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f9fafb";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = !n.read_status
                      ? "#f0f7ff"
                      : "#fff";
                  }}
                >
                  <div style={{ display: "flex", gap: "8px" }}>
                    <span style={{ fontSize: "1.2rem" }}>
                      {!n.read_status ? "●" : "✓"}
                    </span>
                    <div style={{ flex: 1 }}>
                      <p
                        style={{
                          margin: "0 0 4px 0",
                          color: "#111",
                          fontSize: "14px",
                          fontWeight: !n.read_status ? "500" : "400",
                        }}
                      >
                        {n.message}
                      </p>
                      <p
                        style={{
                          margin: "0",
                          color: "#999",
                          fontSize: "12px",
                        }}
                      >
                        {new Date(n.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
