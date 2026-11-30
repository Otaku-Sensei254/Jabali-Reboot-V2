// src/Components/Auth/AuthPage.jsx
import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';
import { useTheme } from '../Context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import ChildOnboarding from '../Onboarding/ChildOnboarding';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import {
  FiSun,
  FiMoon,
  FiUsers,
  FiBookOpen,
  FiMusic,
  FiBarChart2,
  FiHeart,
  FiArrowRight,
  FiSmile,
} from 'react-icons/fi';
import { FaGamepad } from 'react-icons/fa';
import './Auth.css';

const AuthPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    userType: 'parent',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const { email, password, fullName, userType } = formData;
    const isRegister = !isSignIn;

    const result = await login(email, password, userType, fullName, isRegister);

    setSubmitting(false);

    if (result.success) {
      if (isRegister) {
        setIsOnboarding(true);
      } else {
        navigate('/app');
      }
    } else {
      setError(result.error || 'Authentication failed');
    }
  };

  const features = [
    { icon: <FiUsers />, text: 'Personalised child profiles' },
    { icon: <FiBookOpen />, text: 'Interactive learning modules' },
    { icon: <FiMusic />, text: 'Calming music therapy' },
    { icon: <FaGamepad />, text: 'Sensory-friendly games' },
    { icon: <FiBarChart2 />, text: 'Progress tracking dashboard' },
  ];

  if (isOnboarding) {
    return <ChildOnboarding onComplete={() => navigate('/app')} />;
  }

  return (
    <div className="auth-page">
      {/* ── Left Panel ── */}
      <div className="auth-panel-left">
        <div className="auth-logo-area">
          <div className="auth-logo">
            <img
              src={`${process.env.PUBLIC_URL}/jab.jpeg`}
              alt="Jabali logo"
              className="auth-logo-img"
            />
          </div>
          <h1 className="auth-brand-title">Jabali</h1>
          <p className="auth-brand-subtitle">
            A safe, inclusive learning platform built with love for autistic
            children and their caregivers.
          </p>
        </div>

        <div className="auth-features">
          {features.map((f, i) => (
            <div key={i} className="auth-feature">
              <div className="auth-feature-icon">{f.icon}</div>
              {f.text}
            </div>
          ))}
        </div>

        {/* decorative floating badge */}
        <div className="auth-trust-badge">
          <span className="auth-trust-dot" />
          Trusted by 1,000+ families
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="auth-panel-right">
        <button
          type="button"
          className="auth-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FiMoon size={17} /> : <FiSun size={17} />}
        </button>

        <div className="auth-form-container">
          <div className="auth-form-header">
            <h2>
              {isSignIn ? (
                <span className="auth-heading-inline">
                  Welcome back <FiSmile className="auth-heading-icon" />
                </span>
              ) : (
                'Create your account'
              )}
            </h2>
            <p>
              {isSignIn
                ? 'Sign in to continue your journey on Jabali'
                : 'Join thousands of families supporting their children'}
            </p>
          </div>

          {/* Tabs */}
          <div className="auth-tabs">
            <button
              type="button"
              className={`tab ${isSignIn ? 'active' : ''}`}
              onClick={() => { setIsSignIn(true); setError(''); }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`tab ${!isSignIn ? 'active' : ''}`}
              onClick={() => { setIsSignIn(false); setError(''); }}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}

            {!isSignIn && (
              <>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required={!isSignIn}
                  />
                </div>

                <div className="form-group">
                  <label>I am a…</label>
                  <div className="role-buttons">
                    <button
                      type="button"
                      className={`role-btn ${formData.userType === 'parent' ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, userType: 'parent' })}
                    >
                      <FiUsers /> Parent
                    </button>
                    <button
                      type="button"
                      className={`role-btn ${formData.userType === 'caregiver' ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, userType: 'caregiver' })}
                    >
                      <FiHeart /> Caregiver
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={isSignIn ? 'Your password' : 'Create a secure password'}
                  required
                  disabled={submitting}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? (
                'Please wait...'
              ) : (
                <>
                  <span>{isSignIn ? 'Sign In' : 'Create Account'}</span>
                  <FiArrowRight />
                </>
              )}
            </button>

            {isSignIn && (
              <div className="forgot-password">
                <a href="#reset">Forgot your password?</a>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
