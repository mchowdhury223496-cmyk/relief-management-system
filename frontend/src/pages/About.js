import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#23395d", color: "#fff", paddingTop: "80px" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          position: "fixed",
          top: 100,
          left: 20,
          padding: "8px 12px",
          cursor: "pointer",
          backgroundColor: "white",
          color: "#23395d",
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

      <section style={{ padding: "60px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "36px",
              marginBottom: "24px",
              fontWeight: "bold",
              textAlign: "center",
              color: "#fff",
            }}
          >
            About RELIFY
          </h1>
          <p
            style={{
              color: "#e0e7ff",
              fontSize: "16px",
              lineHeight: "1.8",
              marginBottom: "40px",
              textAlign: "center",
            }}
          >
            RELIFY is a comprehensive relief management system designed to connect communities,
            volunteers, and donors in times of crisis. Our mission is to streamline the process of
            distributing aid and coordinating relief efforts effectively.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              marginTop: "48px",
            }}
          >
            <div
              style={{
                padding: "32px",
                background: "#1e3a8a",
                borderRadius: "8px",
                borderTop: "4px solid #3b82f6",
                transition: "all 0.3s ease",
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
              <h3 style={{ color: "#60a5fa", marginBottom: "12px", fontSize: "20px" }}>
                🎯 Our Mission
              </h3>
              <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                To empower communities by providing transparent, efficient, and scalable relief
                management solutions that connect donors, volunteers, and those in need.
              </p>
            </div>

            <div
              style={{
                padding: "32px",
                background: "#1e3a8a",
                borderRadius: "8px",
                borderTop: "4px solid #3b82f6",
                transition: "all 0.3s ease",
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
              <h3 style={{ color: "#60a5fa", marginBottom: "12px", fontSize: "20px" }}>
                🌍 Our Vision
              </h3>
              <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                A world where relief efforts are coordinated seamlessly, reaching those in need
                quickly and efficiently. We envision a connected network of compassionate individuals.
              </p>
            </div>

            <div
              style={{
                padding: "32px",
                background: "#1e3a8a",
                borderRadius: "8px",
                borderTop: "4px solid #3b82f6",
                transition: "all 0.3s ease",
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
              <h3 style={{ color: "#60a5fa", marginBottom: "12px", fontSize: "20px" }}>
                ⭐ Our Values
              </h3>
              <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                Transparency, accountability, community engagement, and commitment to making a real
                difference in people's lives. Trust is at the core of everything we do.
              </p>
            </div>
          </div>

          <div style={{ marginTop: "60px", padding: "32px", background: "#1e3a8a", borderRadius: "8px" }}>
            <h3 style={{ color: "#60a5fa", marginBottom: "16px", fontSize: "20px" }}>
              What We Offer
            </h3>
            <ul style={{ color: "#e0e7ff", lineHeight: "2", marginLeft: "20px" }}>
              <li>🎁 Donation Management - Easily track and manage donations in real-time</li>
              <li>🤝 Volunteer Coordination - Connect volunteers with relief tasks</li>
              <li>📊 Admin Dashboard - Comprehensive analytics and event management</li>
              <li>📱 User-Friendly Platform - Simple interface for all user types</li>
              <li>🔐 Secure & Transparent - Build trust through security and transparency</li>
            </ul>
          </div>
        </div>
      </section>

      <footer
        style={{
          padding: "40px 24px",
          marginTop: 24,
          background: "#1a2744",
          borderTop: "1px solid #3b82f6",
          textAlign: "center",
        }}
      >
        <div style={{ color: "#e0e7ff" }}>
          Follow us: Facebook | Twitter | Instagram
        </div>
        <div style={{ marginTop: 8, color: "#e0e7ff" }}>
          © RELIFY 2026 —{" "}
          <a href="#" style={{ color: "#60a5fa", textDecoration: "none" }}>
            Privacy
          </a>{" "}
          ·{" "}
          <a href="#" style={{ color: "#60a5fa", textDecoration: "none" }}>
            Terms
          </a>
        </div>
      </footer>
    </div>
  );
}
