import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";

export default function SkillsSection() {
  const colors = [
    "#00c8ff",
    "#0070ff",
    "#00ffaa",
    "#ff6060",
    "#aa00ff",
    "#ffaa00",
  ];

  return (
    <SectionWrapper id="skills" title="Skills" subtitle="TECH STACK">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {Object.entries(DATA.skills).map(([category, items], ci) => (
          <div
            key={category}
            style={{
              padding: "1.5rem",
              borderRadius: "12px",
              border: `1px solid ${colors[ci % colors.length]}22`,
              background: `${colors[ci % colors.length]}06`,
              backdropFilter: "blur(10px)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h3
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "2px",
                color: colors[ci % colors.length],
                marginBottom: "1rem",
                textTransform: "uppercase",
              }}
            >
              {category}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {items.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: "4px 12px",
                    borderRadius: "4px",
                    background: `${colors[ci % colors.length]}15`,
                    border: `1px solid ${colors[ci % colors.length]}30`,
                    color: "#e0eeff",
                    fontSize: "0.82rem",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
