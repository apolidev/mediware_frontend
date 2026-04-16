import { useState, useEffect, useRef } from "react";
import { globalStyles } from "../../styles/globalStyles";
import { cssVars } from "../../styles/cssVar";

/* ══════════════════════════════
   SVG icon helpers
══════════════════════════════ */
const IconLayers = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
    <path d="M2 17l10 5 10-5"/>
    <path d="M2 12l10 5 10-5"/>
  </svg>
);

const IconMail = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const IconLock = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const IconEye = ({ open = true, size = 16 }) => open ? (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
) : (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const IconCheck = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="none">
    <polyline points="1.5,5 4,7.5 8.5,2.5"
      stroke="var(--accent)" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconCheckCircle = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const IconAlertCircle = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.74-1.33-1.74-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0112 6.8c1.02.004 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

/* ══════════════════════════════
   Main LoginPage component
══════════════════════════════ */
export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const styleInjected = useRef(false);

  // Inject global styles once
  useEffect(() => {
    if (styleInjected.current) return;
    styleInjected.current = true;
    const el = document.createElement("style");
    el.textContent = globalStyles;
    document.head.appendChild(el);
    return () => { try { document.head.removeChild(el); } catch {} };
  }, []);

  const isEmailValid = email.includes("@") && email.includes(".");

  const handleSubmit = async () => {
    if (!email || !password) {
      setStatus("error");
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (!isEmailValid) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setStatus(null);

    await new Promise((r) => setTimeout(r, 1800));

    setLoading(false);

    if (email === "demo@app.com" && password === "password") {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMsg("Invalid credentials. Try demo@app.com / password");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div>
        
      {/* Floating card */}
      <div className="lp-card" role="main">
        <div className="lp-card-topline" />

        {/* Logo / Header */}
        <div className="lp-logo-wrap">
          <h1 className="lp-title">Welcome back</h1>
        <span style={{
                color: "#F1F5F9",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: "700",
                fontSize: "46px",
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}>
                Medi<span style={{ color: "#0537ff" }}>Ware</span>
              </span>
          <p className="lp-subtitle">Sign in to continue to your dashboard</p>
        </div>

        {/* Alert banners */}
        {status === "error" && (
          <div className="lp-alert lp-alert-error" role="alert">
            <IconAlertCircle size={15} />
            {errorMsg}
          </div>
        )}
        {status === "success" && (
          <div className="lp-alert lp-alert-success" role="alert">
            <IconCheckCircle size={15} />
            Login successful! Redirecting…
          </div>
        )}

        {/* Email field */}
        <div className="lp-form-group">
          <label className="lp-label" htmlFor="lp-email">Email address</label>
          <div className="lp-input-wrap">
            <span className="lp-input-icon"><IconMail /></span>
            <input
              id="lp-email"
              className={`lp-input${emailTouched && !isEmailValid && email ? " lp-input-error" : ""}`}
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              onKeyDown={handleKeyDown}
              aria-label="Email address"
            />
          </div>
        </div>

        {/* Password field */}
        <div className="lp-form-group">
          <label className="lp-label" htmlFor="lp-password">Password</label>
          <div className="lp-input-wrap">
            <span className="lp-input-icon"><IconLock /></span>
            <input
              id="lp-password"
              className="lp-input"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Password"
            />
            <button
              className="lp-toggle-pw"
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              <IconEye open={showPw} />
            </button>
          </div>
        </div>

        {/* Remember / Forgot row */}
        <div className="lp-form-footer">
          <label className="lp-remember" onClick={() => setRemember((v) => !v)}>
            <div className={`lp-checkbox${remember ? " checked" : ""}`} role="checkbox" aria-checked={remember} tabIndex={0}
              onKeyDown={(e) => e.key === " " && setRemember((v) => !v)}>
              {remember && <IconCheck />}
            </div>
            Remember me
          </label>
          <button className="lp-forgot" type="button">Forgot password?</button>
        </div>

        {/* Submit button */}
        <button
          className="lp-btn-primary"
          onClick={handleSubmit}
          disabled={loading || status === "success"}
          type="button"
          aria-live="polite"
        >
          {loading ? (
            <><div className="lp-spinner" /><span>Signing in…</span></>
          ) : status === "success" ? (
            <><IconCheckCircle size={17} /><span>Success!</span></>
          ) : (
            <span>Sign in</span>
          )}
        </button>

        {/* Divider */}
        <div className="lp-divider">
          <div className="lp-divider-line" />
          <span className="lp-divider-text">or continue with</span>
          <div className="lp-divider-line" />
        </div>

        {/* Social buttons 
        <div className="lp-social-row">
          <button className="lp-btn-social" type="button" aria-label="Sign in with Google">
            <GoogleIcon /> Google
          </button>
          <button className="lp-btn-social" type="button" aria-label="Sign in with GitHub">
            <GithubIcon /> GitHub
          </button>
        </div>*/}

        {/* Sign up link */}
        <p className="lp-signup">
          Don't have an account?
          <button className="lp-signup-link" type="button">Create one</button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;