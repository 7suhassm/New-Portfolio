import { useEffect, useState } from "react";
import DATA from "../data/data";

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const full = DATA.tagline;

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(full.slice(0, i));
      i++;
      if (i > full.length) clearInterval(t);
    }, 60);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        padding: "0 2rem",
      }}
    >
      {/* Glowing ring */}
      <div
        style={{
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          border: "2px solid rgba(0, 200, 255, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "2.5rem",
          position: "relative",
          animation: "spin 12s linear infinite",
        }}
      >
        <div
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            border: "2px solid rgba(0, 200, 255, 0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, rgba(0,100,200,0.3), rgba(0,200,255,0.1))",
              border: "2px solid rgba(0, 200, 255, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4rem",
              boxShadow:
                "0 0 40px rgba(0, 200, 255, 0.3), inset 0 0 40px rgba(0, 100, 255, 0.1)",
            }}
          >
            👨‍💻
          </div>
        </div>
        {/* Orbit dot */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "50%",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#00c8ff",
            boxShadow: "0 0 12px #00c8ff",
            transform: "translateX(-50%)",
          }}
        />
      </div>

      {/* Badge */}
      <div
        style={{
          display: "inline-block",
          padding: "4px 16px",
          borderRadius: "20px",
          border: "1px solid rgba(0, 200, 255, 0.4)",
          background: "rgba(0, 200, 255, 0.06)",
          color: "#00c8ff",
          fontSize: "0.7rem",
          letterSpacing: "3px",
          fontFamily: "'Space Mono', monospace",
          marginBottom: "1.5rem",
          textTransform: "uppercase",
        }}
      >
        Available for Opportunities
      </div>

      <h1
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2.5rem, 7vw, 5rem)",
          fontWeight: 800,
          color: "#fff",
          lineHeight: 1.1,
          margin: "0 0 1rem",
          textShadow: "0 0 60px rgba(0, 200, 255, 0.2)",
        }}
      >
        {DATA.name}
      </h1>

      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(0.85rem, 2vw, 1rem)",
          color: "#00c8ff",
          marginBottom: "1.5rem",
          minHeight: "1.5em",
        }}
      >
        {typed}
        <span style={{ animation: "blink 1s infinite" }}>|</span>
      </div>

      <p
        style={{
          color: "rgba(180, 210, 240, 0.7)",
          maxWidth: "500px",
          lineHeight: 1.8,
          fontSize: "0.95rem",
          marginBottom: "2.5rem",
        }}
      >
        Software Engineer crafting automation-driven business applications and
        modern React frontends. Passionate about building systems that scale.
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          style={{
            padding: "12px 28px",
            borderRadius: "6px",
            background: "linear-gradient(135deg, #0070cc, #00c8ff)",
            border: "none",
            color: "#fff",
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.8rem",
            letterSpacing: "1px",
            cursor: "pointer",
            boxShadow: "0 0 20px rgba(0, 200, 255, 0.3)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
        >
          VIEW PROJECTS
        </button>
        <button
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          style={{
            padding: "12px 28px",
            borderRadius: "6px",
            border: "1px solid rgba(0, 200, 255, 0.4)",
            color: "#00c8ff",
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.8rem",
            letterSpacing: "1px",
            background: "rgba(0, 200, 255, 0.05)",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(0, 200, 255, 0.12)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(0, 200, 255, 0.05)";
            e.target.style.transform = "translateY(0)";
          }}
        >
          CONTACT ME
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "rgba(0, 200, 255, 0.4)",
          fontSize: "0.7rem",
          fontFamily: "'Space Mono', monospace",
          letterSpacing: "2px",
          animation: "float 2s ease-in-out infinite",
        }}
      >
        SCROLL
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, rgba(0,200,255,0.4), transparent)",
          }}
        />
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-8px); } }
      `}</style>
    </section>
  );
}
