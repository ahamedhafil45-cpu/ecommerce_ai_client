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
// INLINE SVG ICONS (Zero Dependencies)
// ==========================================

const Icons = {
  Flask: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v6l4 10v2H5v-2l4-10z"></path>
      <path d="M9 14h6"></path>
    </svg>
  ),
  User: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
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
  CheckCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  XCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  )
};

// ==========================================
// BACKGROUND ANIMATION COMPONENT
// ==========================================

const AnimatedGridBackground = () => {
  return (
    <div style={styles.backgroundContainer}>
      <div style={styles.gridOverlay}></div>
      <div style={styles.ambientGlow1}></div>
      <div style={styles.ambientGlow2}></div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function SignupPage() {
  const navigate = useNavigate();
  const { width } = useWindowSize();
  const isMobile = width < 768;

  // Form State
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });
  
  // UI State
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generalError, setGeneralError] = useState('');

  // Password Requirements State
  const [passReqs, setPassReqs] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false
  });

  // Handle Input Changes & Real-time Validation
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setFormData((prev) => ({ ...prev, [name]: val }));
    setGeneralError('');

    if (name === 'password') {
      setPassReqs({
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9]/.test(value)
      });
    }
  };

  // Calculate overall password strength
  const getPasswordStrength = () => {
    const validCount = Object.values(passReqs).filter(Boolean).length;
    if (validCount === 0) return { width: '0%', color: 'transparent' };
    if (validCount <= 2) return { width: '40%', color: '#ef4444' }; // Weak
    if (validCount <= 4) return { width: '70%', color: '#f59e0b' }; // Fair
    return { width: '100%', color: '#10b981' }; // Strong
  };

  // Validation Checks
  const isUsernameValid = formData.username.length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPasswordValid = Object.values(passReqs).every(Boolean);
  const isConfirmValid = formData.confirmPassword === formData.password && formData.password !== '';
  const isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid && formData.termsAccepted;

  // Handle Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) {
      setGeneralError('Please fulfill all requirements before proceeding.');
      return;
    }

    setIsLoading(true);

    // Simulate Network Request
    setTimeout(() => {
      // 1. Fetch existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem('chemLabUsers')) || [];

      // 2. Check if email already exists
      const userExists = existingUsers.some((u) => u.email === formData.email);
      
      if (userExists) {
        setIsLoading(false);
        setGeneralError('An account with this email already exists.');
        return;
      }

      // 3. Save new user
      const newUser = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        joinedDate: new Date().toISOString()
      };
      
      existingUsers.push(newUser);
      localStorage.setItem('chemLabUsers', JSON.stringify(existingUsers));

      // 4. Trigger Success State
      setIsLoading(false);
      setIsSuccess(true);

      // 5. Redirect to Login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    }, 1500); // 1.5s delay
  };

  // Dynamic field styling
  const getContainerStyle = (fieldName, isValid) => {
    const isFocused = focusedField === fieldName;
    const hasValue = formData[fieldName].length > 0;
    
    let borderColor = 'rgba(255, 255, 255, 0.1)';
    let boxShadow = 'none';

    if (isFocused) {
      borderColor = '#00e5ff';
      boxShadow = '0 0 10px rgba(0, 229, 255, 0.2)';
    } else if (hasValue && !isValid && fieldName !== 'password') {
      borderColor = '#ef4444'; // Red if invalid and not focused
    } else if (hasValue && isValid) {
      borderColor = '#10b981'; // Green if valid
    }

    return { ...styles.inputContainer, borderColor, boxShadow };
  };

  // Success Screen Render
  if (isSuccess) {
    return (
      <div style={styles.pageWrapper}>
        <AnimatedGridBackground />
        <div style={styles.successCard}>
          <div style={styles.successIconWrapper}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h2 style={styles.successTitle}>Clearance Granted!</h2>
          <p style={styles.successDesc}>Your scientist profile has been successfully created. Redirecting to the secure login portal...</p>
          <div style={styles.redirectLoader}></div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageWrapper}>
      <AnimatedGridBackground />
      
      {/* Navigation Bar */}
      <nav style={styles.nav}>
        <Link to="/" style={styles.logo}>
          <Icons.Flask />
          <span>ChemLab<span style={{ color: '#00e5ff' }}>.io</span></span>
        </Link>
      </nav>

      <div style={{ ...styles.splitLayout, flexDirection: isMobile ? 'column' : 'row' }}>
        
        {/* LEFT SIDE: Branding */}
        {!isMobile && (
          <div style={styles.brandingSide}>
            <div style={styles.brandingContent}>
              <div style={styles.badge}>New Registration</div>
              <h1 style={styles.brandingTitle}>Join the Virtual Laboratory</h1>
              <p style={styles.brandingDesc}>
                Create your free account today to experiment with volatile reactions, save your findings, and master chemistry without the physical risks.
              </p>
              
              <div style={styles.testimonialCard}>
                <p style={styles.quote}>"The most intuitive and visually stunning chemistry simulation I've ever used. The safety aspect changes everything."</p>
                <div style={styles.author}>— Dr. E. Richards, Lead Educator</div>
              </div>
            </div>
          </div>
        )}

        {/* RIGHT SIDE: Signup Form */}
        <div style={styles.formSide}>
          <div style={styles.formCard}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Create Profile</h2>
              <p style={styles.formSubtitle}>Fill in your details to gain lab access.</p>
            </div>

            {generalError && (
              <div style={styles.errorBanner}>
                <Icons.XCircle />
                <span>{generalError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>
              
              {/* Username Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Scientist Designation (Username)</label>
                <div style={getContainerStyle('username', isUsernameValid)}>
                  <div style={styles.inputIcon}><Icons.User /></div>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="e.g. Curie_99"
                    disabled={isLoading}
                  />
                  {formData.username && (isUsernameValid ? <Icons.CheckCircle /> : <Icons.XCircle />)}
                </div>
              </div>

              {/* Email Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Official Email</label>
                <div style={getContainerStyle('email', isEmailValid)}>
                  <div style={styles.inputIcon}><Icons.Mail /></div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="name@domain.com"
                    disabled={isLoading}
                  />
                  {formData.email && (isEmailValid ? <Icons.CheckCircle /> : <Icons.XCircle />)}
                </div>
              </div>

              {/* Password Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Secure Password</label>
                <div style={getContainerStyle('password', isPasswordValid)}>
                  <div style={styles.inputIcon}><Icons.Lock /></div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="Create a strong password"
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
                
                {/* Password Strength Meter */}
                {formData.password && (
                  <div style={styles.strengthContainer}>
                    <div style={styles.strengthBarBg}>
                      <div style={{ ...styles.strengthBarFill, ...getPasswordStrength() }}></div>
                    </div>
                    <div style={styles.requirementsGrid}>
                      <span style={{ color: passReqs.length ? '#10b981' : '#64748b', fontSize: '0.75rem' }}>✓ 8+ chars</span>
                      <span style={{ color: passReqs.upper ? '#10b981' : '#64748b', fontSize: '0.75rem' }}>✓ Uppercase</span>
                      <span style={{ color: passReqs.lower ? '#10b981' : '#64748b', fontSize: '0.75rem' }}>✓ Lowercase</span>
                      <span style={{ color: passReqs.number ? '#10b981' : '#64748b', fontSize: '0.75rem' }}>✓ Number</span>
                      <span style={{ color: passReqs.special ? '#10b981' : '#64748b', fontSize: '0.75rem' }}>✓ Special (!@#)</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Confirm Password</label>
                <div style={getContainerStyle('confirmPassword', isConfirmValid)}>
                  <div style={styles.inputIcon}><Icons.Lock /></div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('confirmPassword')}
                    onBlur={() => setFocusedField(null)}
                    style={styles.input}
                    placeholder="Repeat password"
                    disabled={isLoading}
                  />
                  {formData.confirmPassword && (isConfirmValid ? <Icons.CheckCircle /> : <Icons.XCircle />)}
                </div>
              </div>

              {/* Terms Checkbox */}
              <label style={styles.checkboxLabel}>
                <div style={{ ...styles.customCheckbox, backgroundColor: formData.termsAccepted ? '#00e5ff' : 'transparent', borderColor: formData.termsAccepted ? '#00e5ff' : 'rgba(255,255,255,0.3)' }}>
                  {formData.termsAccepted && <Icons.CheckCircle />}
                </div>
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  style={{ display: 'none' }}
                />
                <span style={styles.termsText}>
                  I agree to the <a href="#" style={styles.link}>Safety Protocol</a> and <a href="#" style={styles.link}>Terms of Service</a>.
                </span>
              </label>

              {/* Submit Button */}
              <button 
                type="submit" 
                style={{ 
                  ...styles.submitBtn, 
                  opacity: (!isFormValid || isLoading) ? 0.5 : 1,
                  cursor: (!isFormValid || isLoading) ? 'not-allowed' : 'pointer'
                }}
                disabled={!isFormValid || isLoading}
              >
                {isLoading ? (
                  <span style={styles.loader}></span>
                ) : (
                  <>
                    Complete Registration <Icons.ArrowRight />
                  </>
                )}
              </button>
            </form>

            <p style={styles.loginPrompt}>
              Already have lab clearance?{' '}
              <Link to="/login" style={styles.linkBold}>Log in here</Link>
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
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
    pointerEvents: 'none',
  },
  gridOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
  },
  ambientGlow1: {
    position: 'absolute',
    top: '-20%',
    left: '-10%',
    width: '50vw',
    height: '50vw',
    background: 'radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 60%)',
    filter: 'blur(60px)',
  },
  ambientGlow2: {
    position: 'absolute',
    bottom: '-20%',
    right: '-10%',
    width: '60vw',
    height: '60vw',
    background: 'radial-gradient(circle, rgba(0, 119, 255, 0.05) 0%, transparent 60%)',
    filter: 'blur(60px)',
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
    paddingTop: '60px', // Account for absolute nav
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
    maxWidth: '540px',
  },
  badge: {
    display: 'inline-block',
    padding: '0.4rem 1rem',
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    color: '#00e5ff',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
    border: '1px solid rgba(0, 229, 255, 0.2)',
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
    marginBottom: '3rem',
  },
  testimonialCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '1.5rem',
    borderRadius: '16px',
    backdropFilter: 'blur(10px)',
    borderLeft: '4px solid #00e5ff',
  },
  quote: {
    color: '#e2e8f0',
    fontStyle: 'italic',
    lineHeight: '1.5',
    marginBottom: '1rem',
  },
  author: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    fontWeight: '600',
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
    maxWidth: '520px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  formHeader: {
    marginBottom: '2rem',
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
    gap: '1.25rem',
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
    padding: '0.85rem 0',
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
  strengthContainer: {
    marginTop: '0.25rem',
  },
  strengthBarBg: {
    height: '4px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '0.5rem',
  },
  strengthBarFill: {
    height: '100%',
    transition: 'all 0.3s ease',
  },
  requirementsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem 1rem',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  customCheckbox: {
    width: '20px',
    height: '20px',
    border: '2px solid',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    flexShrink: 0,
    marginTop: '2px',
  },
  termsText: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  },
  link: {
    color: '#00e5ff',
    textDecoration: 'none',
    transition: 'text-decoration 0.2s',
  },
  linkBold: {
    color: '#00e5ff',
    textDecoration: 'none',
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: '#00e5ff',
    color: '#050914',
    border: 'none',
    borderRadius: '12px',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)',
    marginTop: '1rem',
  },
  loader: {
    width: '24px',
    height: '24px',
    border: '3px solid rgba(5, 9, 20, 0.3)',
    borderTop: '3px solid #050914',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loginPrompt: {
    textAlign: 'center',
    marginTop: '2rem',
    color: '#94a3b8',
    fontSize: '0.95rem',
  },
  successCard: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'rgba(10, 17, 32, 0.8)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '24px',
    padding: '4rem',
    textAlign: 'center',
    boxShadow: '0 0 100px rgba(16, 185, 129, 0.1)',
    zIndex: 100,
    maxWidth: '500px',
    width: '90%',
  },
  successIconWrapper: {
    width: '100px',
    height: '100px',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 2rem',
    boxShadow: '0 0 30px rgba(16, 185, 129, 0.2)',
    animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
  },
  successTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '1rem',
  },
  successDesc: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '2.5rem',
  },
  redirectLoader: {
    width: '40px',
    height: '40px',
    border: '4px solid rgba(16, 185, 129, 0.2)',
    borderTop: '4px solid #10b981',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '0 auto',
  }
};

// Add keyframes dynamically
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  @keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
`;
document.head.appendChild(styleSheet);