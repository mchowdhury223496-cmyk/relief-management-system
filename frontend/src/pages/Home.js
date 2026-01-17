import { useEffect, useState } from "react";
import SimpleCarousel from "../components/SimpleCarousel";
import API from "../services/api";

// Simple landing page with fading hero backgrounds and events carousel
export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [donateImageIndex, setDonateImageIndex] = useState(0);

  const donateImages = [
    "https://via.placeholder.com/240x180?text=Donate+Money",
    "https://via.placeholder.com/240x180?text=Donate+Items",
    "https://via.placeholder.com/240x180?text=Help+Community",
  ];

  useEffect(() => {
    setLoading(true);
    API.get("/events")
      .then((res) => setEvents(res.data.events || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDonateImageIndex((prevIndex) => (prevIndex + 1) % donateImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Add animations to style tag
  const styles = `
    @keyframes slideInFromRight {
      from {
        opacity: 0;
        transform: translateX(100%);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `;

  return (
    <div
      style={{ backgroundColor: "#87CEEB", color: "#000", minHeight: "100vh" }}
    >
      <style>{styles}</style>
      <section
        style={{
          height: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#87CEEB",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(/images/hero1.jpg), url(/images/hero2.jpg), url(/images/hero3.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: "fadeBG 12s infinite",
            opacity: 0.3,
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h1
              style={{
                fontSize: 44,
                margin: 0,
                color: "black",
                animation: "slideInFromLeft 1s ease-out forwards",
              }}
            >
              RELIFY — Relief Management System
            </h1>
            <p
              style={{
                fontSize: 18,
                color: "black",
                animation: "slideInFromRight 1.2s ease-out forwards",
              }}
            >
              Connect, donate, and volunteer to help communities in need.
            </p>
          </div>
          <a
            href="/login"
            style={{
              display: "inline-block",
              padding: "12px 20px",
              background: "#ff6b6b",
              color: "#fff",
              borderRadius: 6,
              textDecoration: "none",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
              marginBottom: "40px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.boxShadow = "0 4px 12px rgba(255, 107, 107, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            Donate Now
          </a>
        </div>
      </section>

      <section
        style={{ padding: "40px 24px", backgroundColor: "#87CEEB" }}
        id="get-involved"
      >
        <h2
          style={{
            color: "black",
            fontSize: "28px",
            marginBottom: "24px",
            fontWeight: "bold",
          }}
        >
          Features
        </h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <div
            style={{
              flex: "1 1 300px",
              padding: 28,
              background: "#1e3a8a",
              borderRadius: 8,
              borderLeft: "4px solid #1e3a8a",
              overflow: "hidden",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2d5ba3";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1e3a8a";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <h3
              style={{ color: "#fff", fontSize: "20px", marginBottom: "12px" }}
            >
              Donate
            </h3>
            <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
              Donate money or items to community events.
            </p>
          </div>
          <div
            style={{
              flex: "1 1 300px",
              padding: 28,
              background: "#1e3a8a",
              borderRadius: 8,
              borderLeft: "4px solid #1e3a8a",
              overflow: "hidden",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2d5ba3";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1e3a8a";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <h3
              style={{ color: "#fff", fontSize: "20px", marginBottom: "12px" }}
            >
              Volunteer
            </h3>
            <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
              View tasks and update status from your dashboard.
            </p>
          </div>
          <div
            style={{
              flex: "1 1 300px",
              padding: 28,
              background: "#1e3a8a",
              borderRadius: 8,
              borderLeft: "4px solid #1e3a8a",
              overflow: "hidden",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2d5ba3";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1e3a8a";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <h3
              style={{ color: "#fff", fontSize: "20px", marginBottom: "12px" }}
            >
              Manage
            </h3>
            <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
              Supervisors manage events and allocate donations.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 24px", backgroundColor: "#87CEEB" }}>
        <h2
          style={{
            color: "black",
            fontSize: "28px",
            marginBottom: "24px",
            fontWeight: "bold",
          }}
        >
          Upcoming Events
        </h2>
        {loading ? (
          <p style={{ color: "#666" }}>Loading...</p>
        ) : (
          <SimpleCarousel items={events} />
        )}
      </section>

      <footer
        style={{
          padding: "40px 24px",
          marginTop: 24,
          background: "#87CEEB",
          borderTop: "1px solid #87CEEB",
        }}
        id="contact"
      >
        <div style={{ color: "black" }}>
          Follow us: Facebook | Twitter | Instagram
        </div>
        <div style={{ marginTop: 8, color: "black" }}>
          © RELIFY 2026 —{" "}
          <a href="#" style={{ color: "#1e3a8a", textDecoration: "none" }}>
            Privacy
          </a>{" "}
          ·{" "}
          <a href="#" style={{ color: "#1e3a8a", textDecoration: "none" }}>
            Terms
          </a>
        </div>
      </footer>

      <style>{`@keyframes fadeBG {0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} @keyframes slideInFromLeft {0%{transform:translateX(-100%);opacity:0}100%{transform:translateX(0);opacity:1}}`}</style>
    </div>
  );
}
