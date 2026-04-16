// typography.styles.js
export const typography = {
  // ─── Main Header h1 ───────────────────────────────────────
  h1: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.25rem, 2.5vw, 2.25rem)",
    fontWeight: 700,
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    color: "rgb(255, 255, 255)",
    margin: 0,
  },

  h1Accent: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    background: "linear-gradient(90deg, #F0F4FF 0%, #00D4FF 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0,
  },

  // ─── Secondary Header h2 ──────────────────────────────────
  h2: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)",
    fontWeight: 700,
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
    color: "var(--text-primary)",
    margin: 0,
  },

  h2Muted: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)",
    fontWeight: 700,
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
    color: "var(--text-secondary)",
    margin: 0,
  },

  // ─── Section Label (eyebrow above headers) ────────────────
  eyebrow: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.7rem",
    fontWeight: 500,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--accent)",
    margin: 0,
  },

  // ─── Subtitle / lead text under headers ───────────────────
  subtitle: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "clamp(0.9rem, 1.0vw, 0.03rem)",
    fontWeight: 350,
    lineHeight: 1.7,
    color: "white",
    margin: 0,
  },

    labelField: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "clamp(0.7rem, 0.8vw, 0.02rem)",
    fontWeight: 150,
    lineHeight: 1.7,
    color: "white",
    margin: 0,
  },
};