import { useState } from "react";
import "./Login.css";
import { apiCall, setAuthData } from "../utils/api";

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

export default function LoginPage({ prefillEmail, onLogin, onGoSignup }) {
  const [form, setForm]       = useState({ email: prefillEmail || "", password: "" });
  const [errors, setErrors]   = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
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
    setErrors({});
    
    try {
      const data = await apiCall('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      
      if (data.success) {
        setAuthData(data.token, data.user);
        setLoading(false);
        setSuccess(true);
        setTimeout(() => onLogin && onLogin(data.user), 1200);
      } else {
        setLoading(false);
        setErrors({ api: data.message || "Login failed. Please try again." });
      }
    } catch (err) {
      setLoading(false);
      setErrors({ api: "Network error. Please check your connection." });
    }
  };

  return (
    <div className="login-root">
      {success && (
        <div className="login-success">
          <div className="success-icon">✓</div>
          <div className="success-heading">Welcome back</div>
          <div className="success-msg">Taking you to the store…</div>
        </div>
      )}

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="logo-mark">S</div>
          <div className="logo-wordmark">SmartBazar</div>
        </div>

        <h2 className="login-title">Sign in</h2>
        <p className="login-sub">
          New here?{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); onGoSignup && onGoSignup(); }}>
            Create an account
          </a>
        </p>

        {errors.api && <div className="field-err api-error" style={{ marginBottom: 16, textAlign: 'center' }}>{errors.api}</div>}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="login-field">
            <label className="login-label">Email Address</label>
            <div className="input-wrap">
              <input
                className={`login-input${errors.email ? " error" : ""}`}
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange("email")}
                autoComplete="email"
              />
            </div>
            {errors.email && <div className="field-err">{errors.email}</div>}
          </div>

          {/* Password */}
          <div className="login-field">
            <label className="login-label">
              Password
              <a href="#">Forgot password?</a>
            </label>
            <div className="input-wrap">
              <input
                className={`login-input${errors.password ? " error" : ""}`}
                type={showPwd ? "text" : "password"}
                placeholder="Your password"
                value={form.password}
                onChange={handleChange("password")}
                autoComplete="current-password"
              />
              <button type="button" className="eye-toggle" onClick={() => setShowPwd(v => !v)}>
                <EyeIcon open={showPwd} />
              </button>
            </div>
            {errors.password && <div className="field-err">{errors.password}</div>}
          </div>

          {/* Remember */}
          <div className="remember-row">
            <div
              className={`custom-checkbox${remember ? " checked" : ""}`}
              onClick={() => setRemember(r => !r)}
            />
            <span className="remember-text" onClick={() => setRemember(r => !r)}>
              Keep me signed in
            </span>
          </div>

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="or-row">or continue with</div>

        <div className="social-row">
          <button className="social-btn">
            <svg width="15" height="15" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button className="social-btn">
            <svg width="15" height="15" fill="#1877f2" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
