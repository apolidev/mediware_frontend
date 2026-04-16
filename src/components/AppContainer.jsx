import "bootstrap/dist/css/bootstrap.min.css";

const cssVars = {
  "--bg-base": "#080E1A",
  "--bg-card": "rgba(255,255,255,0.04)",
  "--bg-card-hover": "rgba(255,255,255,0.07)",
  "--accent": "#00D4FF",
  "--accent-dim": "rgba(0,212,255,0.15)",
  "--accent-glow": "rgba(0,212,255,0.25)",
  "--text-primary": "#F0F4FF",
  "--text-secondary": "rgba(240,244,255,0.55)",
  "--border": "rgba(255,255,255,0.08)",
  "--border-accent": "rgba(0,212,255,0.35)",
  "--success": "#00E5A0",
  "--warning": "#FFB547",
  "--danger": "#FF5C7A",
};

export default function AppContainer({ children, fluid = false }) {
  return (
    <div style={{ ...cssVars, background: "var(--bg-base)", minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif", color: "var(--text-primary)",
      position: "relative", overflow: "hidden" }}>

      {/* Ambient background glows */}
      <div style={{ position: "fixed", width: 500, height: 500, borderRadius: "50%",
        background: "rgba(0,212,255,0.06)", filter: "blur(100px)",
        top: -150, left: -100, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", width: 400, height: 400, borderRadius: "50%",
        background: "rgba(80,40,200,0.07)", filter: "blur(100px)",
        bottom: -80, right: -80, pointerEvents: "none", zIndex: 0 }} />

      {/* Content wrapper */}
      <div
        className={fluid ? "container-fluid" : "container-xxl"}
        style={{ position: "relative", zIndex: 1, paddingTop: "1.5rem", paddingBottom: "2rem" }}
      >
        {children}
      </div>
    </div>
  );
}