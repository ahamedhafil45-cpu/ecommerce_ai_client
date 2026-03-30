import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';

// ==========================================
// PAGE IMPORTS
// ==========================================
// Based on your folder structure, these pull from the 'pages' directory
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LabDashboard from './pages/Dashboard.jsx';

// ==========================================
// GLOBAL AUTHENTICATION CONTEXT
// ==========================================
// This manages the user's session globally across all components.
const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on initial load
  useEffect(() => {
    const checkSession = () => {
      try {
        const session = localStorage.getItem('chemLabSession');
        if (session) {
          setUser(JSON.parse(session));
        }
      } catch (error) {
        console.error("Failed to parse session", error);
        localStorage.removeItem('chemLabSession');
      } finally {
        setLoading(false);
      }
    };
    checkSession();
    // Also listen for login/logout events dispatched by pages to update context
    const handleStorageLogin = () => {
      try {
        const session = JSON.parse(localStorage.getItem('chemLabSession'));
        if (session) setUser(session);
      } catch (e) { console.warn('Invalid session payload', e); }
    };
    const handleStorageLogout = () => setUser(null);

    window.addEventListener('chemlab:login', handleStorageLogin);
    window.addEventListener('chemlab:logout', handleStorageLogout);

    return () => {
      window.removeEventListener('chemlab:login', handleStorageLogin);
      window.removeEventListener('chemlab:logout', handleStorageLogout);
    };
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('chemLabSession', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chemLabSession');
  };

  if (loading) {
    // Global loading state while checking auth
    return (
      <div className="global-loader-container">
        <div className="global-spinner"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ==========================================
// ROUTE GUARDS (PROTECTED ROUTES)
// ==========================================
// Prevents unauthenticated users from accessing the lab
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Redirect them to the login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// ==========================================
// ROUTE GUARDS (PUBLIC ONLY)
// ==========================================
// Prevents logged-in users from seeing the login/signup pages again
const PublicOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (user) {
    return <Navigate to="/lab" replace />;
  }

  return children;
};

// ==========================================
// ERROR BOUNDARY
// ==========================================
// Catches crashes in child components so the whole app doesn't white-screen
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Critical System Failure</h2>
          <p>The virtual laboratory encountered an unexpected error.</p>
          <button onClick={() => window.location.reload()} className="global-btn">
            Reboot System
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ==========================================
// Lab page will render the main Dashboard
// ==========================================

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="app-container">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              
              <Route path="/login" element={
                <PublicOnlyRoute>
                  <LoginPage />
                </PublicOnlyRoute>
              } />
              
              <Route path="/signup" element={
                <PublicOnlyRoute>
                  <SignupPage />
                </PublicOnlyRoute>
              } />

              {/* Protected Routes - Requires Authentication */}
              <Route path="/lab" element={
                <ProtectedRoute>
                  <LabDashboard />
                </ProtectedRoute>
              } />

              {/* Catch-all 404 Route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;