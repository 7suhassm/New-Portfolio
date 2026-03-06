import { useState } from "react";
import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // ⬅️ prevents page navigation

    if (!form.name || !form.email || !form.message) return;

    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );

    // Opens default email client WITHOUT breaking SPA
    window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;

    setSent(true);

    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 4000);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid rgba(0, 200, 255, 0.2)",
    background: "rgba(0, 100, 200, 0.06)",
    color: "#e0eeff",
    fontSize: "0.9rem",
    fontFamily: "'Space Mono', monospace",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <SectionWrapper id="contact" title="Get In Touch" subtitle="CONTACT">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
        }}
      >
        {/* LEFT SIDE — INFO */}
        <div>
          <p
            style={{
              color: "rgba(180, 210, 240, 0.7)",
              lineHeight: 1.9,
              marginBottom: "2rem",
            }}
          >
            I’m open to new opportunities, collaborations, and interesting
            projects. Drop a message and let’s connect.
          </p>

          {[
            {
              icon: "📧",
              label: "Email",
              value: DATA.email,
              href: `mailto:${DATA.email}`,
            },
            {
              icon: "📱",
              label: "Phone",
              value: DATA.phone,
              href: `tel:${DATA.phone}`,
            },
            {
              icon: "💼",
              label: "LinkedIn",
              value: "Suhas SM",
              href: DATA.linkedin,
            },
            {
              icon: "🐙",
              label: "GitHub",
              value: "7suhassm",
              href: DATA.github,
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                gap: "1rem",
                padding: "1rem",
                borderRadius: "10px",
                border: "1px solid rgba(0, 200, 255, 0.1)",
                background: "rgba(0, 200, 255, 0.03)",
                textDecoration: "none",
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
              <div>
                <div
                  style={{
                    color: "rgba(180, 210, 240, 0.5)",
                    fontSize: "0.7rem",
                    fontFamily: "'Space Mono', monospace",
                    letterSpacing: "1px",
                  }}
                >
                  {item.label.toUpperCase()}
                </div>
                <div style={{ color: "#00c8ff" }}>{item.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* RIGHT SIDE — FORM */}
        <div
          style={{
            padding: "2rem",
            borderRadius: "16px",
            border: "1px solid rgba(0, 200, 255, 0.15)",
            background: "rgba(0, 100, 200, 0.05)",
          }}
        >
          {sent ? (
            <div style={{ textAlign: "center", padding: "3rem 0" }}>
              <div style={{ fontSize: "3rem" }}>✅</div>
              <p style={{ color: "#00c8ff" }}>Email sent successfully</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                style={inputStyle}
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <br />
              <br />
              <input
                type="email"
                style={inputStyle}
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <br />
              <br />
              <textarea
                rows={5}
                style={{ ...inputStyle, resize: "vertical" }}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <br />
              <br />
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #0070cc, #00c8ff)",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                SEND MESSAGE →
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </SectionWrapper>
  );
}
