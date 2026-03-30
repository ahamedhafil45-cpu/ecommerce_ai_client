import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// ==========================================
// CUSTOM HOOKS
// ==========================================

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

// ==========================================
// INLINE SVG ICONS
// ==========================================

const Icons = {
  Flask: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v6l4 10v2H5v-2l4-10z"></path>
      <path d="M9 14h6"></path>
    </svg>
  ),
  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  ),
  Lock: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  ),
  Eye: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  EyeOff: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  ),
  Alert: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  )
};

// ==========================================
// BACKGROUND ANIMATION COMPONENT
// ==========================================

const FloatingBubbles = () => {
  return (
    <div style={styles.bubblesContainer}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bubbleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 229, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(0, 229, 255, 0)" />
          </radialGradient>
        </defs>
        {[...Array(15)].map((_, i) => {
          const size = Math.random() * 60 + 20;
          const left = Math.random() * 100;
          const duration = Math.random() * 10 + 10;
          const delay = Math.random() * 5;
          return (
            <circle
              key={i}
              cx={`${left}%`}
              cy="110%"
              r={size}
              fill="url(#bubbleGlow)"
              style={{
                animation: `floatUp ${duration}s infinite linear ${delay}s`,
              }}
            >
              <animate attributeName="cy" from="110%" to="-10%" dur={`${duration}s`} repeatCount="indefinite" begin={`${delay}s`} />
              <animate attributeName="cx" values={`${left}%; ${left - 5}%; ${left + 5}%; ${left}%`} dur={`${duration / 2}s`} repeatCount="indefinite" />
            </circle>
          );
        })}
      </svg>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function LoginPage() {
  const navigate = useNavigate();
  const { width } = useWindowSize();
  const isMobile = width < 768;

  // Form State
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '', general: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear specific error when user starts typing
    if (errors[name] || errors.general) {
      setErrors((prev) => ({ ...prev, [name]: '', general: '' }));
    }
  };

  // Pre-fill demo credentials
  const handleDemoLogin = () => {
    setFormData({ email: 'demo@chemlab.io', password: 'DemoPassword123!' });
    setErrors({ email: '', password: '', general: '' });
  };

  // Handle Form Submission with LocalStorage validation
  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    let newErrors = { email: '', password: '', general: '' };

    // Basic Validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    }

    if (!isValid) {
      setErrors(newErrors);
      return;
    }

    // Simulate Network Request & LocalStorage Check
    setIsLoading(true);
    
    setTimeout(() => {
      // Fetch users from LocalStorage (set by Signup page)
      const storedUsers = JSON.parse(localStorage.getItem('chemLabUsers')) || [];
      
      // Check for Demo Account bypass
      const isDemo = formData.email === 'demo@chemlab.io' && formData.password === 'DemoPassword123!';
      
      // Find matching user
      const userMatch = storedUsers.find(
        (user) => user.email === formData.email && user.password === formData.password
      );

      if (userMatch || isDemo) {
        // Create session
        localStorage.setItem('chemLabSession', JSON.stringify(userMatch || { username: 'Demo Scientist', email: formData.email }));
        // Notify AuthProvider that a login occurred
        try { window.dispatchEvent(new Event('chemlab:login')); } catch (e) { /* ignore */ }
        navigate('/lab');
      } else {
        setIsLoading(false);
        setErrors((prev) => ({ 
          ...prev, 
          general: 'Invalid email or password. Please try again or create an account.' 
        }));
      }
    }, 1200); // 1.2s simulated delay
  };

  // Dynamic styles based on state
  const getContainerStyle = (fieldName) => ({
    ...styles.inputContainer,
    borderColor: errors[fieldName] ? '#ef4444' : focusedField === fieldName ? '#00e5ff' : 'rgba(255, 255, 255, 0.1)',
    boxShadow: focusedField === fieldName && !errors[fieldName] ? '0 0 10px rgba(0, 229, 255, 0.2)' : 'none',
  });

  return (
    <div style={styles.pageWrapper}>
      <FloatingBubbles />
      
      {/* Navigation Bar (Simplified for Auth Pages) */}
      <nav style={styles.nav}>
        <Link to="/" style={styles.logo}>
          <Icons.Flask />
          <span>ChemLab<span style={{ color: '#00e5ff' }}>.io</span></span>
        </Link>
      </nav>

      <div style={{ ...styles.splitLayout, flexDirection: isMobile ? 'column' : 'row' }}>
        
        {/* LEFT SIDE: Branding / Visuals */}
        {!isMobile && (
          <div style={styles.brandingSide}>
            <div style={styles.brandingContent}>
              <h1 style={styles.brandingTitle}>Welcome Back to the Lab</h1>
              <p style={styles.brandingDesc}>
                Log in to access your personal workstation, review your experiment history, and discover new chemical reactions in a 100% safe virtual environment.
              </p>
              
              <div style={styles.featureList}>
                <div style={styles.featureItem}>
                  <div style={styles.featureBullet}></div>
                  <span>Access 30+ interactive chemicals</span>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureBullet}></div>
                  <span>Real-time particle and fluid physics</span>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureBullet}></div>
                  <span>Save your custom experiments safely</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RIGHT SIDE: Login Form */}
        <div style={styles.formSide}>
          <div style={styles.formCard}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Secure Login</h2>
              <p style={styles.formSubtitle}>Enter your credentials to access the laboratory.</p>
            </div>

            {errors.general && (
              <div style={styles.errorBanner}>
                <Icons.Alert />
                <span>{errors.general}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>
              
              {/* Email Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label>
                <div style={getContainerStyle('email')}>
                  <div style={styles.inputIcon}><Icons.Mail /></div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="scientist@chemlab.io"
                    disabled={isLoading}
                  />
                </div>
                {errors.email && <span style={styles.errorText}>{errors.email}</span>}
              </div>

              {/* Password Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Password</label>
                <div style={getContainerStyle('password')}>
                  <div style={styles.inputIcon}><Icons.Lock /></div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="••••••••"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                    disabled={isLoading}
                  >
                    {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
                  </button>
                </div>
                {errors.password && <span style={styles.errorText}>{errors.password}</span>}
              </div>

              {/* Forgot Password Link */}
              <div style={styles.formOptions}>
                <a href="#" style={styles.forgotLink} onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                style={{ ...styles.submitBtn, opacity: isLoading ? 0.7 : 1 }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span style={styles.loader}></span>
                ) : (
                  <>
                    Initialize Workstation <Icons.ArrowRight />
                  </>
                )}
              </button>
            </form>

            <div style={styles.divider}>
              <span style={styles.dividerLine}></span>
              <span style={styles.dividerText}>OR</span>
              <span style={styles.dividerLine}></span>
            </div>

            {/* Demo Button */}
            <button 
              type="button" 
              onClick={handleDemoLogin} 
              style={styles.demoBtn}
              disabled={isLoading}
            >
              Use Demo Account
            </button>

            <p style={styles.signupPrompt}>
              Don't have clearance yet?{' '}
              <Link to="/signup" style={styles.signupLink}>Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MASSIVE INLINE STYLES DICTIONARY
// ==========================================

const styles = {
  pageWrapper: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: '#050914',
    color: '#e2e8f0',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  bubblesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
    pointerEvents: 'none',
  },
  nav: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    padding: '2rem',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#fff',
    textDecoration: 'none',
    letterSpacing: '-0.5px',
  },
  splitLayout: {
    display: 'flex',
    flex: 1,
    zIndex: 1,
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  brandingSide: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '4rem',
    position: 'relative',
  },
  brandingContent: {
    maxWidth: '500px',
  },
  brandingTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    color: '#fff',
    lineHeight: '1.1',
    marginBottom: '1.5rem',
  },
  brandingDesc: {
    fontSize: '1.1rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    marginBottom: '2.5rem',
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: '#e2e8f0',
    fontSize: '1rem',
    fontWeight: '500',
  },
  featureBullet: {
    width: '8px',
    height: '8px',
    backgroundColor: '#00e5ff',
    borderRadius: '50%',
    boxShadow: '0 0 10px #00e5ff',
  },
  formSide: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  formCard: {
    backgroundColor: 'rgba(10, 17, 32, 0.7)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '24px',
    padding: '3rem',
    width: '100%',
    maxWidth: '480px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  formHeader: {
    marginBottom: '2.5rem',
    textAlign: 'center',
  },
  formTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '0.5rem',
  },
  formSubtitle: {
    color: '#94a3b8',
    fontSize: '0.95rem',
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#ef4444',
    padding: '1rem',
    borderRadius: '12px',
    marginBottom: '1.5rem',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#cbd5e1',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  inputContainer: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid',
    borderRadius: '12px',
    padding: '0 1rem',
    transition: 'all 0.2s ease',
  },
  inputIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '0.75rem',
  },
  input: {
    flex: 1,
    backgroundColor: 'transparent',
    border: 'none',
    color: '#fff',
    padding: '1rem 0',
    fontSize: '1rem',
    outline: 'none',
    width: '100%',
  },
  eyeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.5rem',
    marginLeft: '0.5rem',
  },
  errorText: {
    color: '#ef4444',
    fontSize: '0.8rem',
    marginTop: '0.25rem',
  },
  formOptions: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '-0.5rem',
  },
  forgotLink: {
    color: '#00e5ff',
    fontSize: '0.85rem',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  submitBtn: {
    backgroundColor: '#00e5ff',
    color: '#050914',
    border: 'none',
    borderRadius: '12px',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)',
    marginTop: '0.5rem',
  },
  loader: {
    width: '24px',
    height: '24px',
    border: '3px solid rgba(5, 9, 20, 0.3)',
    borderTop: '3px solid #050914',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: '2rem 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dividerText: {
    padding: '0 1rem',
    color: '#64748b',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  demoBtn: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#fff',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  signupPrompt: {
    textAlign: 'center',
    marginTop: '2rem',
    color: '#94a3b8',
    fontSize: '0.95rem',
  },
  signupLink: {
    color: '#00e5ff',
    textDecoration: 'none',
    fontWeight: '600',
  }
};

// Add keyframes for loader and bubbles dynamically
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  @keyframes floatUp { 0% { transform: translateY(0); } 100% { transform: translateY(-120vh); } }
`;
document.head.appendChild(styleSheet);