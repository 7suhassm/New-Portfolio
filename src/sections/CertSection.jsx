import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";

export default function CertSection() {
  return (
    <SectionWrapper
      id="certifications"
      title="Certifications"
      subtitle="CREDENTIALS"
    >
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        {DATA.certs.map((cert, i) => (
          <div
            key={i}
            style={{
              flex: "1 1 300px",
              padding: "2rem",
              borderRadius: "12px",
              border: "1px solid rgba(0, 200, 255, 0.15)",
              background: "rgba(0, 100, 200, 0.05)",
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={{ fontSize: "2.5rem" }}>{cert.icon}</div>
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1rem",
                  marginBottom: "0.25rem",
                }}
              >
                {cert.name}
              </h3>
              {cert.year && (
                <span
                  style={{
                    padding: "2px 10px",
                    borderRadius: "10px",
                    background: "rgba(0, 200, 255, 0.1)",
                    color: "#00c8ff",
                    fontSize: "0.75rem",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  {cert.year}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
