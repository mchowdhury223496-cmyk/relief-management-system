import { useNavigate } from "react-router-dom";

export default function GetInvolved() {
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
            Get Involved & Make a Difference
          </h1>

          <div
            style={{
              background: "#1e3a8a",
              padding: "40px",
              borderRadius: "12px",
              borderLeft: "6px solid #3b82f6",
              marginBottom: "48px",
            }}
          >
            <p
              style={{
                color: "#e0e7ff",
                fontSize: "18px",
                lineHeight: "2",
                marginBottom: "20px",
              }}
            >
              <strong>Every crisis demands compassion. Every community deserves hope.</strong>
            </p>
            <p
              style={{
                color: "#e0e7ff",
                fontSize: "16px",
                lineHeight: "1.8",
                marginBottom: "20px",
              }}
            >
              We live in a world where disasters strike without warning—floods devastate homes, earthquakes displace families, and emergencies leave communities struggling. In these critical moments, the power to help is in your hands.
            </p>
            <p
              style={{
                color: "#e0e7ff",
                fontSize: "16px",
                lineHeight: "1.8",
                marginBottom: "20px",
              }}
            >
              RELIFY exists for one simple reason: <strong>to connect compassionate people like you with communities that need help the most.</strong> We believe that when we work together, we can transform suffering into solutions, despair into hope, and crisis into recovery.
            </p>
            <p
              style={{
                color: "#e0e7ff",
                fontSize: "16px",
                lineHeight: "1.8",
              }}
            >
              Your involvement matters. Whether you donate, volunteer, or simply spread awareness, you're not just contributing—you're <strong>saving lives, rebuilding homes, and restoring dignity</strong> to those who need it most.
            </p>
          </div>

          <div style={{ marginBottom: "48px" }}>
            <h2
              style={{
                fontSize: "28px",
                color: "#fff",
                marginBottom: "32px",
                textAlign: "center",
              }}
            >
              Why Your Donation Matters
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              <div
                style={{
                  padding: "28px",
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
                  💙 Direct Impact
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  100% of your donation reaches those in need. We ensure transparency and accountability
                  so you know exactly where your generosity goes.
                </p>
              </div>

              <div
                style={{
                  padding: "28px",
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
                  🚀 Real-Time Relief
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  Our platform connects donors to relief efforts instantly, ensuring aid reaches affected
                  communities at critical moments when it's needed most.
                </p>
              </div>

              <div
                style={{
                  padding: "28px",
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
                  🤝 Community Power
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  Join thousands of volunteers and donors working together. Your contribution becomes part
                  of a movement that transforms entire communities.
                </p>
              </div>

              <div
                style={{
                  padding: "28px",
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
                  📊 Transparent Tracking
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  Track your donation's journey from contribution to impact. See how your generosity is
                  helping rebuild lives and restore hope.
                </p>
              </div>

              <div
                style={{
                  padding: "28px",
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
                  🌟 Lasting Change
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  Your contribution isn't just immediate relief—it's rebuilding, recovery, and resilience
                  that helps communities prevent future crises.
                </p>
              </div>

              <div
                style={{
                  padding: "28px",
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
                  ❤️ Join a Movement
                </h3>
                <p style={{ color: "#e0e7ff", lineHeight: "1.6" }}>
                  Be part of something bigger. Connect with compassionate individuals worldwide who
                  believe that together, we can make a real difference.
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #1e3a8a 0%, #2d5ba3 100%)",
              padding: "48px",
              borderRadius: "12px",
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            <h2
              style={{
                fontSize: "28px",
                color: "#fff",
                marginBottom: "20px",
              }}
            >
              Ready to Make a Difference?
            </h2>
            <p
              style={{
                color: "#e0e7ff",
                fontSize: "16px",
                marginBottom: "32px",
                lineHeight: "1.8",
              }}
            >
              Every donation, every volunteer hour, every share brings us closer to a world where
              communities have the support they need. Don't wait for someone else to act.
              <br />
              <strong>Your moment to help is now.</strong>
            </p>
            <button
              onClick={() => navigate("/login")}
              style={{
                padding: "14px 36px",
                fontSize: "16px",
                fontWeight: "600",
                background: "#60a5fa",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#3b82f6";
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "#60a5fa";
                e.target.style.transform = "scale(1)";
              }}
            >
              Get Started Today
            </button>
          </div>

          <div
            style={{
              background: "#1e3a8a",
              padding: "32px",
              borderRadius: "8px",
              borderLeft: "4px solid #3b82f6",
            }}
          >
            <h3 style={{ color: "#60a5fa", marginBottom: "16px" }}>
              ✨ Ways You Can Get Involved
            </h3>
            <ul style={{ color: "#e0e7ff", lineHeight: "2", marginLeft: "20px" }}>
              <li>
                <strong>💰 Donate:</strong> Contribute funds directly to active relief efforts and see your
                impact in real-time
              </li>
              <li>
                <strong>🤝 Volunteer:</strong> Offer your time and skills to help coordinate relief and
                support affected communities
              </li>
              <li>
                <strong>📢 Advocate:</strong> Share RELIFY with your network and spread awareness about
                the importance of coordinated relief
              </li>
              <li>
                <strong>📦 Donate Items:</strong> Contribute essential goods that communities urgently
                need during crises
              </li>
              <li>
                <strong>💡 Get Employed:</strong> Join our team as we grow. Help build the future of
                relief management
              </li>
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
