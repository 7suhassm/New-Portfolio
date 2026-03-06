import { useEffect, useState } from "react";

const links = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "contact",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(2, 8, 23, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0, 200, 255, 0.1)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          color: "#00c8ff",
          fontWeight: 700,
          fontSize: "1.1rem",
          letterSpacing: "2px",
        }}
      >
        &lt;SUHAS/&gt;
      </div>

      {/* Desktop Nav */}
      <div style={{ display: "flex", gap: "2rem" }} className="desktop-nav">
        {links.map((l) => (
          <button
            key={l}
            onClick={() => scrollTo(l)}
            style={{
              background: "none",
              border: "none",
              color: "rgba(200, 230, 255, 0.7)",
              cursor: "pointer",
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.8rem",
              letterSpacing: "1px",
              padding: "4px 0",
              borderBottom: "2px solid transparent",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "#00c8ff";
              e.target.style.borderBottom = "2px solid #00c8ff";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "rgba(200, 230, 255, 0.7)";
              e.target.style.borderBottom = "2px solid transparent";
            }}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="hamburger"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#00c8ff",
          fontSize: "1.4rem",
          display: "none",
        }}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "64px",
            left: 0,
            right: 0,
            background: "rgba(2, 8, 23, 0.98)",
            display: "flex",
            flexDirection: "column",
            padding: "1rem 2rem",
            gap: "1rem",
            borderBottom: "1px solid rgba(0, 200, 255, 0.15)",
          }}
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                background: "none",
                border: "none",
                color: "#00c8ff",
                textAlign: "left",
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.9rem",
                cursor: "pointer",
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {/* Responsive Rules */}
      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
