import SectionWrapper from "../components/SectionWrapper";
import DATA from "../data/data";
import { useState } from "react";
export default function ProjectsSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <SectionWrapper id="projects" title="Projects" subtitle="WHAT I'VE BUILT">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
          position: "relative",
          zIndex: 5,
        }}
      >
        {DATA.projects.map((project, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: "2rem",
              borderRadius: "16px",
              border: `1px solid ${hovered === i ? "rgba(0, 200, 255, 0.4)" : "rgba(0, 200, 255, 0.1)"}`,
              background:
                hovered === i
                  ? "rgba(0, 120, 200, 0.1)"
                  : "rgba(0, 100, 200, 0.04)",
              backdropFilter: "blur(10px)",
              cursor: "default",
              transform: hovered === i ? "translateY(-6px)" : "translateY(0)",
              transition: "all 0.3s ease",
              boxShadow:
                hovered === i ? "0 20px 40px rgba(0, 200, 255, 0.1)" : "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
              {project.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.1rem",
                color: "#fff",
                marginBottom: "0.75rem",
              }}
            >
              {project.name}
            </h3>
            <p
              style={{
                color: "rgba(180, 210, 240, 0.7)",
                fontSize: "0.88rem",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              {project.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "3px 10px",
                    borderRadius: "4px",
                    background: "rgba(0, 200, 255, 0.08)",
                    border: "1px solid rgba(0, 200, 255, 0.2)",
                    color: "#00c8ff",
                    fontSize: "0.75rem",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
