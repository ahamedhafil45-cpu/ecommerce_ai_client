import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// ==========================================
// CUSTOM HOOKS
// ==========================================

// Hook for responsive inline styles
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

// Hook for scroll animations (Intersection Observer)
const useIntersectionObserver = (options) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, isIntersecting];
};

// ==========================================
// INLINE SVG ICONS (Zero Dependencies)
// ==========================================

const Icons = {
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  ),
  Shield: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  ),
  Flask: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v6l4 10v2H5v-2l4-10z"></path>
      <path d="M9 14h6"></path>
    </svg>
  ),
  Zap: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  )
};

// ==========================================
// SUB-COMPONENTS
// ==========================================

const AnimatedMolecule = () => {
  return (
    <div style={styles.moleculeContainer}>
      <svg width="400" height="400" viewBox="0 0 400 400" style={styles.svgMolecule}>
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Background Glow */}
        <circle cx="200" cy="200" r="150" fill="url(#glow)" />
        
        {/* Orbits */}
        <ellipse cx="200" cy="200" rx="160" ry="60" fill="none" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="2" transform="rotate(30 200 200)" />
        <ellipse cx="200" cy="200" rx="160" ry="60" fill="none" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="2" transform="rotate(90 200 200)" />
        <ellipse cx="200" cy="200" rx="160" ry="60" fill="none" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="2" transform="rotate(150 200 200)" />

        {/* Nucleus */}
        <circle cx="200" cy="200" r="20" fill="#00e5ff" style={{ filter: 'drop-shadow(0 0 10px #00e5ff)' }} />
        <circle cx="190" cy="190" r="8" fill="#fff" opacity="0.8" />
        <circle cx="210" cy="210" r="12" fill="#008b99" opacity="0.6" />

        {/* Electrons with inline animation (SVG native) */}
        <g transform="rotate(30 200 200)">
          <circle cx="40" cy="200" r="6" fill="#f59e0b">
            <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="4s" repeatCount="indefinite" />
          </circle>
        </g>
        <g transform="rotate(90 200 200)">
          <circle cx="40" cy="200" r="6" fill="#f59e0b">
            <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="5s" repeatCount="indefinite" />
          </circle>
        </g>
        <g transform="rotate(150 200 200)">
          <circle cx="40" cy="200" r="6" fill="#f59e0b">
            <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="6s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </div>
  );
};

const StatCounter = ({ endValue, label, duration = 2000 }) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isIntersecting) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * endValue));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [isIntersecting, endValue, duration]);

  return (
    <div ref={ref} style={styles.statCard}>
      <h3 style={styles.statNumber}>{count}+</h3>
      <p style={styles.statLabel}>{label}</p>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      style={{ ...styles.featureCard, ...(isHovered ? styles.featureCardHover : {}) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.featureIconWrapper}><Icon /></div>
      <h4 style={styles.featureTitle}>{title}</h4>
      <p style={styles.featureDesc}>{description}</p>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

export default function LandingPage() {
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Responsive logic applied to styles
  const navStyle = {
    ...styles.nav,
    ...(scrolled ? styles.navScrolled : {}),
  };

  const heroStyle = {
    ...styles.heroSection,
    flexDirection: isMobile ? 'column' : 'row',
    textAlign: isMobile ? 'center' : 'left',
    paddingTop: isMobile ? '120px' : '160px',
  };

  return (
    <div style={styles.pageContainer}>
      {/* Background Effects */}
      <div style={styles.ambientBackground}></div>
      <div style={styles.gridOverlay}></div>

      {/* Navigation */}
      <nav style={navStyle}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <Icons.Flask />
            <span style={styles.logoText}>ChemLab<span style={{color: '#00e5ff'}}>.io</span></span>
          </div>

          {!isMobile ? (
            <div style={styles.navLinks}>
              <a href="#features" style={styles.navLink}>Features</a>
              <a href="#reactions" style={styles.navLink}>Reactions</a>
              <Link to="/login" style={styles.navLink}>Login</Link>
              <Link to="/signup" style={styles.primaryButtonBtn}>Sign Up Free</Link>
            </div>
          ) : (
            <button style={styles.menuButton} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Icons.Menu />
            </button>
          )}
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMobile && mobileMenuOpen && (
          <div style={styles.mobileMenu}>
            <Link to="/login" style={styles.mobileNavLink}>Login</Link>
            <Link to="/signup" style={{...styles.mobileNavLink, color: '#00e5ff'}}>Sign Up Free</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header style={heroStyle}>
        <div style={styles.heroTextContent}>
          <div style={styles.badge}>v2.0 Now Live</div>
          <h1 style={styles.headline}>
            Perform Safe Chemical <br />
            <span style={styles.textGradient}>Experiments Online</span>
          </h1>
          <p style={styles.subtitle}>
            A fully interactive, drag-and-drop virtual laboratory. Mix 30+ chemicals, observe real-time reactions, and learn chemistry without the physical hazards.
          </p>
          <div style={{ ...styles.buttonGroup, justifyContent: isMobile ? 'center' : 'flex-start' }}>
            <Link to="/signup" style={styles.primaryButton}>
              Start Experiment
              <span style={styles.btnArrow}>→</span>
            </Link>
            <a href="#demo" style={styles.secondaryButton}>Watch Demo</a>
          </div>
        </div>
        
        <div style={styles.heroVisual}>
          <AnimatedMolecule />
        </div>
      </header>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <StatCounter endValue={30} label="Available Chemicals" />
        <StatCounter endValue={15} label="Unique Reactions" />
        <StatCounter endValue={100} label="Percent Safe" />
        <StatCounter endValue={5000} label="Active Students" />
      </section>

      {/* Features Section */}
      <section id="features" style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Why Choose Virtual ChemLab?</h2>
          <p style={styles.sectionSubtitle}>Experience the thrill of discovery with state-of-the-art simulation tools.</p>
        </div>
        
        <div style={{...styles.featureGrid, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)'}}>
          <FeatureCard 
            icon={Icons.Flask}
            title="Drag & Drop Mixing"
            description="Intuitively drag chemicals from the shelf into your beaker to trigger realistic reactions instantly."
          />
          <FeatureCard 
            icon={Icons.Zap}
            title="Real-time Animations"
            description="Watch solutions change color, form precipitates, or release gases like H2 and CO2 with smooth visual effects."
          />
          <FeatureCard 
            icon={Icons.Shield}
            title="100% Risk-Free"
            description="Perform highly reactive experiments (like Sodium in Water) without the need for safety goggles or fume hoods."
          />
        </div>
      </section>

      {/* Interactive CTA / Warning Section */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaCard}>
          <div style={styles.warningBanner}>
            ⚠️ This is a virtual simulation. Do not try dangerous experiments in real life.
          </div>
          <h2 style={styles.ctaTitle}>Ready to enter the lab?</h2>
          <p style={styles.ctaDesc}>Create your free account today and start mixing.</p>
          <Link to="/signup" style={{...styles.primaryButton, margin: '0 auto', display: 'inline-flex'}}>
            Enter Laboratory
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerBrand}>
            <div style={{...styles.logo, marginBottom: '1rem'}}>
              <Icons.Flask /> ChemLab.io
            </div>
            <p style={styles.footerText}>Empowering the next generation of scientists through accessible, safe, and interactive web technologies.</p>
          </div>
          <div style={styles.footerLinks}>
            <h4 style={styles.footerHeading}>Platform</h4>
            <Link to="/lab" style={styles.footerLink}>The Lab</Link>
            <Link to="/login" style={styles.footerLink}>Login</Link>
            <Link to="/signup" style={styles.footerLink}>Sign Up</Link>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>&copy; 2026 Virtual Chemistry Lab. Built with strictly HTML, CSS, and JS concepts.</p>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// MASSIVE INLINE STYLES DICTIONARY
// ==========================================

const styles = {
  pageContainer: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: '#050914',
    color: '#e2e8f0',
    minHeight: '100vh',
    position: 'relative',
    overflowX: 'hidden',
  },
  ambientBackground: {
    position: 'fixed',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(circle at 50% 30%, rgba(0, 229, 255, 0.05) 0%, transparent 60%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
  gridOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    zIndex: 0,
    pointerEvents: 'none',
  },
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    transition: 'all 0.3s ease',
    borderBottom: '1px solid transparent',
  },
  navScrolled: {
    backgroundColor: 'rgba(5, 9, 20, 0.8)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
  },
  navContent: {
    width: '100%',
    maxWidth: '1200px',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '-0.5px',
  },
  logoText: {
    position: 'relative',
    top: '2px',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'color 0.2s',
    cursor: 'pointer',
  },
  primaryButtonBtn: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    color: '#00e5ff',
    border: '1px solid rgba(0, 229, 255, 0.3)',
    padding: '0.6rem 1.2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
    boxShadow: '0 0 15px rgba(0, 229, 255, 0.1)',
  },
  menuButton: {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
  },
  mobileMenu: {
    position: 'absolute',
    top: '80px',
    left: 0,
    right: 0,
    backgroundColor: '#0a1120',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem 0',
  },
  mobileNavLink: {
    padding: '1rem 2rem',
    color: '#fff',
    textDecoration: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  heroSection: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    gap: '4rem',
  },
  heroTextContent: {
    flex: '1',
    maxWidth: '600px',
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
  headline: {
    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
    lineHeight: '1.1',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '1.5rem',
    letterSpacing: '-1px',
  },
  textGradient: {
    background: 'linear-gradient(to right, #00e5ff, #0077ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    marginBottom: '2.5rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  primaryButton: {
    backgroundColor: '#00e5ff',
    color: '#050914',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)',
  },
  btnArrow: {
    fontSize: '1.2rem',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
  },
  heroVisual: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moleculeContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '500px',
    aspectRatio: '1/1',
  },
  svgMolecule: {
    width: '100%',
    height: '100%',
  },
  statsSection: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1000px',
    margin: '-4rem auto 4rem',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
    padding: '2rem',
    backgroundColor: 'rgba(10, 17, 32, 0.6)',
    backdropFilter: 'blur(16px)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
  },
  statCard: {
    flex: '1',
    minWidth: '150px',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: '800',
    color: '#00e5ff',
    margin: '0 0 0.5rem 0',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: 0,
  },
  section: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1200px',
    margin: '8rem auto',
    padding: '0 2rem',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '1rem',
  },
  sectionSubtitle: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  featureGrid: {
    display: 'grid',
    gap: '2rem',
  },
  featureCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '2.5rem',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  featureCardHover: {
    transform: 'translateY(-10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderColor: 'rgba(0, 229, 255, 0.3)',
    boxShadow: '0 20px 40px rgba(0, 229, 255, 0.05)',
  },
  featureIconWrapper: {
    width: '60px',
    height: '60px',
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  },
  featureTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '1rem',
  },
  featureDesc: {
    color: '#94a3b8',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  ctaSection: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1000px',
    margin: '8rem auto',
    padding: '0 2rem',
  },
  ctaCard: {
    backgroundColor: '#0a1120',
    borderRadius: '24px',
    padding: '4rem 2rem',
    textAlign: 'center',
    border: '1px solid rgba(0, 229, 255, 0.2)',
    boxShadow: '0 0 50px rgba(0, 229, 255, 0.1)',
    position: 'relative',
    overflow: 'hidden',
  },
  warningBanner: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    color: '#f59e0b',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid rgba(245, 158, 11, 0.2)',
    display: 'inline-block',
    marginBottom: '2rem',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '1rem',
  },
  ctaDesc: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    marginBottom: '2.5rem',
  },
  footer: {
    position: 'relative',
    zIndex: 1,
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    backgroundColor: 'rgba(5, 9, 20, 0.8)',
    padding: '4rem 2rem 2rem',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '3rem',
    marginBottom: '4rem',
  },
  footerBrand: {
    maxWidth: '400px',
  },
  footerText: {
    color: '#94a3b8',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  footerHeading: {
    color: '#fff',
    fontSize: '1.1rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  footerBottom: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    color: '#64748b',
    fontSize: '0.85rem',
  }
};