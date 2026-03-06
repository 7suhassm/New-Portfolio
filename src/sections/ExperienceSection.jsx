import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" title="Experience" subtitle="WORK HISTORY">
      {DATA.experience.map((exp, i) => (
        <div
          key={i}
          style={{
            position: "relative",
            paddingLeft: "2rem",
            borderLeft: "2px solid rgba(0, 200, 255, 0.2)",
          }}
        >
          {/* Timeline dot */}
          <div
            style={{
              position: "absolute",
              left: "-7px",
              top: "6px",
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#00c8ff",
              boxShadow: "0 0 16px #00c8ff",
            }}
          />

          <div
            style={{
              padding: "2rem",
              borderRadius: "12px",
              border: "1px solid rgba(0, 200, 255, 0.12)",
              background: "rgba(0, 100, 200, 0.05)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "0.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.3rem",
                  color: "#fff",
                  margin: 0,
                }}
              >
                {exp.role}
              </h3>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "20px",
                  background: "rgba(0, 200, 255, 0.1)",
                  border: "1px solid rgba(0, 200, 255, 0.25)",
                  color: "#00c8ff",
                  fontSize: "0.75rem",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                {exp.duration}
              </span>
            </div>
            <p
              style={{
                color: "#00c8ff",
                fontSize: "0.9rem",
                marginBottom: "1.5rem",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {exp.company} · {exp.location}
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {exp.highlights.map((h, j) => (
                <li
                  key={j}
                  style={{
                    color: "rgba(180, 210, 240, 0.8)",
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                    paddingLeft: "1.2rem",
                    position: "relative",
                  }}
                >
                  <span
                    style={{ position: "absolute", left: 0, color: "#00c8ff" }}
                  >
                    ▸
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </SectionWrapper>
  );
}
