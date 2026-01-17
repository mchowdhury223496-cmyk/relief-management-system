import { useNavigate } from "react-router-dom";

export default function ContactUs() {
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

      <section style={{ padding: "60px 24px", backgroundColor: "#23395d" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "40px",
              marginBottom: "24px",
              fontWeight: "bold",
              textAlign: "center",
              color: "#fff",
            }}
          >
            Contact Us
          </h1>

          <p
            style={{
              color: "#e0e7ff",
              fontSize: "18px",
              lineHeight: "1.8",
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            Have questions or need help? Get in touch with our team. We're here to support you and
            answer any inquiries about RELIFY.
          </p>

          <div style={{ marginBottom: "48px" }}>
            <h2
              style={{
                fontSize: "28px",
                color: "#fff",
                marginBottom: "32px",
                textAlign: "center",
              }}
            >
              🤝 Meet Our Admin Team
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "32px",
              }}
            >
              <div
                style={{
                  padding: "32px",
                  background: "#1e3a8a",
                  borderRadius: "12px",
                  borderTop: "4px solid #3b82f6",
                  textAlign: "center",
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
                <h3 style={{ color: "#60a5fa", marginBottom: "12px", fontSize: "22px" }}>
                  👤 Affif Chowdhury
                </h3>
                <p style={{ color: "#e0e7ff", marginBottom: "8px" }}>
                  <strong>Project Administrator</strong>
                </p>
                <div style={{ marginTop: "20px", color: "#e0e7ff" }}>
                  <p style={{ marginBottom: "8px" }}>
                    📧 <a href="mailto:affif@relify.com" style={{ color: "#60a5fa", textDecoration: "none" }}>
                      affif@relify.com
                    </a>
                  </p>
                  <p style={{ marginBottom: "8px" }}>
                    📱 Contact via RELIFY Dashboard
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: "32px",
                  background: "#1e3a8a",
                  borderRadius: "12px",
                  borderTop: "4px solid #3b82f6",
                  textAlign: "center",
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
                <h3 style={{ color: "#60a5fa", marginBottom: "12px", fontSize: "22px" }}>
                  👤 Dip
                </h3>
                <p style={{ color: "#e0e7ff", marginBottom: "8px" }}>
                  <strong>Project Administrator</strong>
                </p>
                <div style={{ marginTop: "20px", color: "#e0e7ff" }}>
                  <p style={{ marginBottom: "8px" }}>
                    📧 <a href="mailto:dip@relify.com" style={{ color: "#60a5fa", textDecoration: "none" }}>
                      dip@relify.com
                    </a>
                  </p>
                  <p style={{ marginBottom: "8px" }}>
                    📱 Contact via RELIFY Dashboard
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#1e3a8a",
              padding: "40px",
              borderRadius: "12px",
              borderLeft: "6px solid #3b82f6",
              marginBottom: "48px",
            }}
          >
            <h2 style={{ color: "#fff", marginBottom: "24px" }}>
              📞 Other Ways to Reach Us
            </h2>
            <div style={{ color: "#e0e7ff", lineHeight: "2" }}>
              <p>
                <strong>General Inquiries:</strong> info@relify.com
              </p>
              <p>
                <strong>Support & Technical Issues:</strong> support@relify.com
              </p>
              <p>
                <strong>Donations & Partnerships:</strong> donate@relify.com
              </p>
              <p>
                <strong>Volunteer Opportunities:</strong> volunteer@relify.com
              </p>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #1e3a8a 0%, #2d5ba3 100%)",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            <h2 style={{ color: "#fff", marginBottom: "20px" }}>
              🌍 Follow Us On Social Media
            </h2>
            <div style={{ color: "#e0e7ff", fontSize: "18px", lineHeight: "2" }}>
              <p>
                <a href="#" style={{ color: "#60a5fa", textDecoration: "none", marginRight: "20px" }}>
                  Facebook
                </a>
                <a href="#" style={{ color: "#60a5fa", textDecoration: "none", marginRight: "20px" }}>
                  Twitter
                </a>
                <a href="#" style={{ color: "#60a5fa", textDecoration: "none", marginRight: "20px" }}>
                  Instagram
                </a>
                <a href="#" style={{ color: "#60a5fa", textDecoration: "none" }}>
                  LinkedIn
                </a>
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#1e3a8a",
              padding: "32px",
              borderRadius: "12px",
              borderLeft: "4px solid #3b82f6",
            }}
          >
            <h3 style={{ color: "#60a5fa", marginBottom: "16px" }}>
              ⏱️ Response Time
            </h3>
            <p style={{ color: "#e0e7ff", lineHeight: "1.8" }}>
              We aim to respond to all inquiries within 24-48 hours. During relief operations, response
              times may vary due to our focus on emergency support efforts. For urgent matters, please
              contact our admins directly.
            </p>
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
