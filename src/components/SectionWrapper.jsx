export default function SectionWrapper({ id, title, subtitle, children }) {
  return (
    <section
      id={id}
      style={{
        position: "relative",
        zIndex: 1,
        padding: "100px 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "4rem" }}>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            color: "#00c8ff",
            fontSize: "0.75rem",
            letterSpacing: "3px",
            marginBottom: "0.5rem",
          }}
        >
          // {subtitle || "SECTION"}
        </div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 800,
            color: "#fff",
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          {title}
          <span style={{ color: "#00c8ff" }}>.</span>
        </h2>
        <div
          style={{
            width: "60px",
            height: "3px",
            background: "linear-gradient(to right, #00c8ff, transparent)",
            marginTop: "1rem",
          }}
        />
      </div>
      {children}
    </section>
  );
}
