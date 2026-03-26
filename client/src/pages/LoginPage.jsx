import React, { useState } from "react";

export default function LoginPage({ navigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("landing", "back");
    }, 1400);
  };

  return (
    <div className="noise-bg" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "var(--bg)",
    }}>
      <nav className="nav">
        <div className="nav-logo" onClick={() => navigate("landing", "back")} style={{ cursor: "pointer" }}>LUXE.</div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate("landing", "back")}>← Back to Shop</button>
        </div>
        <button className="nav-cta" onClick={() => navigate("signup")}>Create Account</button>
      </nav>

      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 60px",
        gap: 80,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background decoration */}
        <div style={{
          position: "absolute",
          right: "5%",
          top: "50%",
          transform: "translateY(-50%)",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }} />

        {/* Left brand column */}
        <div style={{ maxWidth: 380, animation: "fadeLeft 0.7s both" }}>
          <p style={{ color: "var(--accent)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>✦ WELCOME BACK</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "3rem", fontWeight: 700, lineHeight: 1.15, marginBottom: 24 }}>
            Your style<br />awaits<em style={{ color: "var(--accent)", fontStyle: "italic" }}>.</em>
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: 36 }}>
            Sign in to access your curated wishlist, member-only drops, and express checkout.
          </p>
          {[["🛍️", "Exclusive Members Drops"], ["✦", "Personal Style Curation"], ["🚀", "Free Express Shipping"]].map(([icon, text]) => (
            <div key={text} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36,
                background: "rgba(200,169,110,0.1)",
                border: "1px solid rgba(200,169,110,0.2)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.9rem",
              }}>{icon}</div>
              <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="form-card">
          <div className="form-title">Sign In</div>
          <div className="form-subtitle">Enter your credentials to continue.</div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div style={{ textAlign: "right", marginBottom: 8, marginTop: -8 }}>
            <button style={{ background: "none", border: "none", color: "var(--accent)", fontSize: "0.82rem", cursor: "pointer", fontFamily: "var(--font-body)" }}>
              Forgot password?
            </button>
          </div>

          {error && (
            <div style={{ background: "rgba(224,92,92,0.1)", border: "1px solid rgba(224,92,92,0.25)", color: "#e05c5c", padding: "12px 16px", borderRadius: 10, fontSize: "0.85rem", marginBottom: 16 }}>
              {error}
            </div>
          )}

          <button
            className="btn-primary form-full-btn"
            onClick={handleSubmit}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? <LoadingSpinner /> : "Sign In →"}
          </button>

          <div className="divider">or</div>

          <button className="btn-ghost form-full-btn" style={{ justifyContent: "center" }}>
            <span>🌐</span> Continue with Google
          </button>

          <div className="form-footer">
            Don't have an account?{" "}
            <button onClick={() => navigate("signup")}>Create one</button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeLeft { from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:translateX(0)} }
      `}</style>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <span style={{
        width: 16, height: 16,
        border: "2px solid rgba(26,18,8,0.3)",
        borderTopColor: "#1a1208",
        borderRadius: "50%",
        display: "inline-block",
        animation: "spin 0.7s linear infinite",
      }} />
      Signing in...
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </span>
  );
}
