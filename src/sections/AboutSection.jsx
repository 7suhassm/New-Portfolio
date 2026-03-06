import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";

export default function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me" subtitle="ABOUT">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        <div>
          <p
            style={{
              color: "rgba(180, 210, 240, 0.8)",
              lineHeight: 1.9,
              fontSize: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            I'm a{" "}
            <strong style={{ color: "#00c8ff" }}>Software Engineer</strong> with
            hands-on experience in Java Full Stack development and Zoho-based
            platforms. Currently working at PBMT, a startup in Chickaballapura,
            where I own the full software lifecycle.
          </p>
          <p
            style={{
              color: "rgba(180, 210, 240, 0.8)",
              lineHeight: 1.9,
              fontSize: "1rem",
              marginBottom: "2rem",
            }}
          >
            I specialize in delivering automation-driven business applications,
            API integrations, and React-based frontends that solve real
            operational problems. From SAP integrations to PWAs, I bring systems
            to life end-to-end.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {[
              { icon: "📍", text: DATA.location },
              { icon: "🎓", text: "B.E. ISE — CGPA 7.94" },
              { icon: "⚡", text: "SIH Hackathon Leader" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 14px",
                  borderRadius: "6px",
                  border: "1px solid rgba(0, 200, 255, 0.2)",
                  background: "rgba(0, 200, 255, 0.04)",
                  color: "rgba(180, 210, 240, 0.8)",
                  fontSize: "0.85rem",
                }}
              >
                {item.icon} {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Education card */}
        <div
          style={{
            padding: "2rem",
            borderRadius: "16px",
            border: "1px solid rgba(0, 200, 255, 0.15)",
            background: "rgba(0, 100, 200, 0.05)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              color: "#00c8ff",
              fontSize: "1.5rem",
              marginBottom: "1rem",
            }}
          >
            🎓
          </div>
          <h3
            style={{
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontSize: "1.1rem",
              marginBottom: "0.5rem",
            }}
          >
            {DATA.education.degree}
          </h3>
          <p
            style={{
              color: "rgba(180, 210, 240, 0.6)",
              fontSize: "0.9rem",
              marginBottom: "0.5rem",
            }}
          >
            {DATA.education.college}
          </p>
          <p
            style={{
              color: "rgba(180, 210, 240, 0.5)",
              fontSize: "0.85rem",
              marginBottom: "1.5rem",
            }}
          >
            {DATA.education.duration}
          </p>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "20px",
              background: "rgba(0, 200, 255, 0.1)",
              border: "1px solid rgba(0, 200, 255, 0.3)",
              color: "#00c8ff",
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.85rem",
            }}
          >
            ⭐ CGPA: {DATA.education.cgpa}
          </div>

          <div
            style={{
              marginTop: "1.5rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(0, 200, 255, 0.1)",
            }}
          >
            <p
              style={{
                color: "rgba(180, 210, 240, 0.5)",
                fontSize: "0.75rem",
                letterSpacing: "2px",
                fontFamily: "'Space Mono', monospace",
                marginBottom: "1rem",
              }}
            >
              LEADERSHIP
            </p>
            {DATA.leadership.map((l, i) => (
              <p
                key={i}
                style={{
                  color: "rgba(180, 210, 240, 0.7)",
                  fontSize: "0.85rem",
                  lineHeight: 1.7,
                  marginBottom: "0.75rem",
                }}
              >
                <span style={{ color: "#00c8ff" }}>→ </span>
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){#about .grid2{grid-template-columns:1fr!important;}}`}</style>
    </SectionWrapper>
  );
}
