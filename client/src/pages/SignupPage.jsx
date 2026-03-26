import React, { useState } from "react";

const steps = ["Account", "Style", "Done"];

export default function SignupPage({ navigate }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [styles, setStyles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const styleOptions = [
    { id: "minimal", label: "Minimal", icon: "◻" },
    { id: "bold", label: "Bold", icon: "■" },
    { id: "classic", label: "Classic", icon: "♦" },
    { id: "streetwear", label: "Streetwear", icon: "★" },
    { id: "luxury", label: "Luxury", icon: "✦" },
    { id: "eclectic", label: "Eclectic", icon: "◈" },
  ];

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const nextStep = () => {
    if (step === 0) {
      if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
      if (form.password !== form.confirm) { setError("Passwords don't match."); return; }
    }
    setError("");
    setStep((s) => s + 1);
  };

  const finish = () => {
    setLoading(true);
    setTimeout(() => navigate("landing", "back"), 1500);
  };

  const toggleStyle = (id) => {
    setStyles((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  };

  return (
    <div className="noise-bg" style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav className="nav">
        <div className="nav-logo" onClick={() => navigate("landing", "back")} style={{ cursor: "pointer" }}>LUXE.</div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate("landing", "back")}>← Back</button>
        </div>
        <button className="nav-link" onClick={() => navigate("login")}>Already a member? Sign in</button>
      </nav>

      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 60px",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* bg orb */}
        <div style={{
          position: "absolute", left: "8%", top: "30%",
          width: 500, height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,169,110,0.05) 0%, transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />

        {/* Stepper */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 48, animation: "fadeUp 0.5s both" }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: 36, height: 36,
                  borderRadius: "50%",
                  background: i <= step ? "var(--accent)" : "var(--surface2)",
                  border: `1px solid ${i <= step ? "var(--accent)" : "var(--border)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: i <= step ? "#1a1208" : "var(--muted)",
                  transition: "all 0.3s",
                }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: i <= step ? "var(--accent)" : "var(--muted)" }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  width: 80, height: 1,
                  background: i < step ? "var(--accent)" : "var(--border)",
                  margin: "0 4px",
                  marginBottom: 22,
                  transition: "background 0.4s",
                }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* STEP 0: Account */}
        {step === 0 && (
          <div className="form-card" style={{ animationDelay: "0s" }}>
            <div className="form-title">Create Account</div>
            <div className="form-subtitle">Join thousands of style-first members worldwide.</div>

            <div className="form-group">
              <label>Full Name</label>
              <input placeholder="Alexandra Chen" value={form.name} onChange={setField("name")} />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={setField("email")} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Min. 8 characters" value={form.password} onChange={setField("password")} />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Repeat password" value={form.confirm} onChange={setField("confirm")} />
            </div>

            {error && <ErrorBox msg={error} />}

            <button className="btn-primary form-full-btn" onClick={nextStep}>Continue →</button>

            <div className="divider">or</div>

            <button className="btn-ghost form-full-btn" style={{ justifyContent: "center" }}>
              <span>🌐</span> Sign up with Google
            </button>

            <div className="form-footer">
              Already a member? <button onClick={() => navigate("login")}>Sign in</button>
            </div>
          </div>
        )}

        {/* STEP 1: Style */}
        {step === 1 && (
          <div className="form-card" style={{ maxWidth: 520, animationDelay: "0s" }}>
            <div className="form-title">Your Style</div>
            <div className="form-subtitle">
              Select your aesthetic. We'll curate your feed accordingly.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
              {styleOptions.map((opt) => {
                const sel = styles.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleStyle(opt.id)}
                    style={{
                      background: sel ? "rgba(200,169,110,0.12)" : "var(--surface2)",
                      border: `1px solid ${sel ? "var(--accent)" : "var(--border)"}`,
                      borderRadius: 12,
                      padding: "18px 20px",
                      display: "flex", alignItems: "center", gap: 12,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      color: sel ? "var(--accent)" : "var(--muted)",
                      textAlign: "left",
                      transform: sel ? "scale(0.97)" : "scale(1)",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem" }}>{opt.icon}</span>
                    <div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 500, color: sel ? "var(--accent)" : "var(--text)" }}>{opt.label}</div>
                    </div>
                    {sel && <span style={{ marginLeft: "auto", fontSize: "0.8rem" }}>✓</span>}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setStep(0)}>← Back</button>
              <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={nextStep}>
                {styles.length === 0 ? "Skip →" : `Continue (${styles.length} selected) →`}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Done */}
        {step === 2 && (
          <div className="form-card" style={{ textAlign: "center", animationDelay: "0s" }}>
            <div style={{ fontSize: "4rem", marginBottom: 24, animation: "bounceIn 0.6s cubic-bezier(0.22,1,0.36,1) both" }}>✦</div>
            <div className="form-title" style={{ textAlign: "center" }}>Welcome to LUXE</div>
            <div className="form-subtitle" style={{ textAlign: "center" }}>
              Your account is ready. Your curated collection awaits, <strong style={{ color: "var(--text)" }}>{form.name.split(" ")[0] || "there"}</strong>.
            </div>

            <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 14, padding: "20px 24px", marginBottom: 28, textAlign: "left" }}>
              {[
                ["📦", "First order ships free"],
                ["🎁", "Welcome gift in your cart"],
                ["✦", "Member access unlocked"],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--border)", color: "var(--muted)", fontSize: "0.9rem", marginBottom: 12 }}>
                  <span>{icon}</span> {text}
                </div>
              ))}
            </div>

            <button
              className="btn-primary form-full-btn"
              onClick={finish}
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Setting things up..." : "Start Shopping →"}
            </button>
          </div>
        )}

      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounceIn { 0%{opacity:0;transform:scale(0.5)} 70%{transform:scale(1.15)} 100%{opacity:1;transform:scale(1)} }
      `}</style>
    </div>
  );
}

function ErrorBox({ msg }) {
  return (
    <div style={{
      background: "rgba(224,92,92,0.1)",
      border: "1px solid rgba(224,92,92,0.25)",
      color: "#e05c5c",
      padding: "12px 16px",
      borderRadius: 10,
      fontSize: "0.85rem",
      marginBottom: 16,
    }}>{msg}</div>
  );
}
