import { useState } from "react";
import "./Signup.css";

function getStrength(pwd) {
  if (!pwd) return 0;
  let s = 0;
  if (pwd.length >= 8)            s++;
  if (/[A-Z]/.test(pwd))          s++;
  if (/[0-9]/.test(pwd))          s++;
  if (/[^A-Za-z0-9]/.test(pwd))  s++;
  return s;
}

const STRENGTH_CLASS = ["", "active-weak", "active-fair", "active-good", "active-strong"];

const EyeIcon = ({ open }) => open ? (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
  </svg>
) : (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default function SignupPage({ onSignup }) {
  const [form, setForm]           = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors]       = useState({});
  const [showPwd, setShowPwd]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [success, setSuccess]     = useState(false);

  const strength = getStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim())                      e.name     = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email))    e.email    = "Enter a valid email address";
    if (!/^\d{10}$/.test(form.phone))           e.phone    = "Enter a valid 10-digit number";
    if (form.password.length < 8)               e.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm)         e.confirm  = "Passwords do not match";
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => onSignup && onSignup(form), 1500);
  };

  return (
    <div className="signup-root">

      {/* ── LEFT PANEL ── */}
      <div className="signup-left">
        <div className="left-bg-gradient" />
        <div className="left-content">
          <div className="left-logo">
            <div className="left-logo-icon">S</div>
            <span className="left-logo-name">SmartBazar</span>
          </div>
          <h1 className="left-headline">
            Fresh groceries,<br /><span>delivered with care.</span>
          </h1>
          <p className="left-sub">
            Join a community that believes quality produce and daily essentials
            should never require a compromise.
          </p>
          <div className="left-features">
            {[
              "Free delivery on every order above ₹499",
              "100% fresh, farm-sourced products",
              "Easy 30-day returns & replacements",
              "Exclusive member pricing & early access",
            ].map((f) => (
              <div className="left-feature" key={f}>
                <div className="left-feature-dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="signup-right">
        {success && (
          <div className="success-overlay">
            <div className="success-ring">✓</div>
            <div className="success-title">Account Created</div>
            <div className="success-sub">Redirecting you to sign in…</div>
          </div>
        )}

        <div className="form-header">
          <h2 className="form-title">Create your account</h2>
          <p className="form-subtitle">
            Already a member?{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); onSignup && onSignup(null); }}>Sign in</a>
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className="field-group">
              <label className="field-label">Full Name</label>
              <div className="field-input-wrap">
                <input
                  className={`field-input${errors.name ? " has-error" : ""}`}
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange("name")}
                />
              </div>
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>
            <div className="field-group">
              <label className="field-label">Phone Number</label>
              <div className="field-input-wrap">
                <input
                  className={`field-input${errors.phone ? " has-error" : ""}`}
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  type="tel"
                />
              </div>
              {errors.phone && <div className="field-error">{errors.phone}</div>}
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Email Address</label>
            <div className="field-input-wrap">
              <input
                className={`field-input${errors.email ? " has-error" : ""}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange("email")}
                type="email"
              />
            </div>
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <div className="field-input-wrap">
              <input
                className={`field-input${errors.password ? " has-error" : ""}`}
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={handleChange("password")}
                type={showPwd ? "text" : "password"}
              />
              <button type="button" className="field-icon" onClick={() => setShowPwd(v => !v)}>
                <EyeIcon open={showPwd} />
              </button>
            </div>
            {form.password && (
              <div className="strength-row">
                {[1, 2, 3, 4].map(seg => (
                  <div key={seg} className={`strength-seg ${strength >= seg ? STRENGTH_CLASS[strength] : ""}`} />
                ))}
              </div>
            )}
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          <div className="field-group">
            <label className="field-label">Confirm Password</label>
            <div className="field-input-wrap">
              <input
                className={`field-input${errors.confirm ? " has-error" : ""}`}
                placeholder="Repeat your password"
                value={form.confirm}
                onChange={handleChange("confirm")}
                type={showConfirm ? "text" : "password"}
              />
              <button type="button" className="field-icon" onClick={() => setShowConfirm(v => !v)}>
                <EyeIcon open={showConfirm} />
              </button>
            </div>
            {errors.confirm && <div className="field-error">{errors.confirm}</div>}
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Creating Account…" : "Create Account"}
          </button>
        </form>

        <div className="or-divider">or</div>

        <button className="google-btn">
          <svg width="17" height="17" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  );
}
