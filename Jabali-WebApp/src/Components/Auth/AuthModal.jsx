// src/Components/Auth/AuthModal.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import ChildOnboarding from '../Onboarding/ChildOnboarding';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import { FiUsers, FiHeart } from 'react-icons/fi';
import './Auth.css';

const AuthModal = () => {
  const {
    authModalOpen,
    authModalMode,
    closeAuthModal,
    login,
  } = useAuth();
  const navigate = useNavigate();

  const [isSignIn, setIsSignIn] = useState(authModalMode !== 'signup');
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

  // Reset the form whenever the modal is (re)opened so the mode is respected.
  React.useEffect(() => {
    if (authModalOpen) {
      setIsSignIn(authModalMode !== 'signup');
      setError('');
      setIsOnboarding(false);
    }
  }, [authModalOpen, authModalMode]);

  if (!authModalOpen) return null;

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
        closeAuthModal();
      }
    } else {
      setError(result.error || 'Authentication failed');
    }
  };

  const finishOnboarding = () => {
    setIsOnboarding(false);
    closeAuthModal();
    navigate('/app');
  };

  return (
    <div className="auth-modal-overlay" role="dialog" aria-modal="true" aria-label="Sign in to Jabali">
      <div className="auth-modal-backdrop" onClick={closeAuthModal} />
      <div className="auth-modal-card">
        <button
          type="button"
          className="auth-modal-close"
          onClick={closeAuthModal}
          aria-label="Close"
        >
          ×
        </button>

        {isOnboarding ? (
          <ChildOnboarding onComplete={finishOnboarding} />
        ) : (
          <div className="auth-form-container">
            <div className="auth-form-header">
              <h2>{isSignIn ? 'Welcome back' : 'Create your account'}</h2>
              <p>
                {isSignIn
                  ? 'Sign in to continue your journey on Jabali'
                  : 'Join thousands of families supporting their children'}
              </p>
            </div>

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
              {error && (
                <div className="auth-error">
                  {error}
                  {isSignIn && /invalid credentials/i.test(error) && (
                    <>
                      {' '}
                      <button
                        type="button"
                        className="auth-inline-link"
                        onClick={() => { setIsSignIn(false); setError(''); }}
                      >
                        Create an account
                      </button>
                    </>
                  )}
                </div>
              )}

              {!isSignIn && (
                <>
                  <div className="form-group">
                    <label htmlFor="modalFullName">Full Name</label>
                    <input
                      id="modalFullName"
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
                        <FiUsers aria-hidden="true" /> Parent
                      </button>
                      <button
                        type="button"
                        className={`role-btn ${formData.userType === 'caregiver' ? 'active' : ''}`}
                        onClick={() => setFormData({ ...formData, userType: 'caregiver' })}
                      >
                        <FiHeart aria-hidden="true" /> Caregiver
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="modalEmail">Email Address</label>
                <input
                  id="modalEmail"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="modalPassword">Password</label>
                <div className="password-wrapper">
                  <input
                    id="modalPassword"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete={isSignIn ? 'current-password' : 'new-password'}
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
                {submitting ? 'Please wait...' : (isSignIn ? '→ Sign In' : '→ Create Account')}
              </button>

              {isSignIn && (
                <div className="forgot-password">
                  <a href="#reset">Forgot your password?</a>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
