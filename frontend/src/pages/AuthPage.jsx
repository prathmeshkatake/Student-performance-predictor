import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  KeyRound,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import { useAuth, isValidEightDigitPassword } from '../context/AuthContext';
import { Badge } from '../components/ui/Card';
import { Hero3DOrb } from '../components/visuals3d/Hero3DOrb';
import './AuthPage.css';

export function AuthPage({ defaultMode = 'signin' }) {
  const navigate = useNavigate();
  const { signIn, createAccount } = useAuth();

  const [mode, setMode] = useState(defaultMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const isSignup = mode === 'signup';
  const digitsEntered = password.length;
  const passwordValid = isValidEightDigitPassword(password);

  const handleSwitchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setSuccessMsg('');
    setConfirmPassword('');
    navigate(nextMode === 'signup' ? '/signup' : '/signin', { replace: true });
  };

  // Restrict strictly to digits and max length 8
  const handlePasswordInput = (setter) => (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 8);
    setter(digitsOnly);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!passwordValid) {
      setError('Password must be exactly 8 numeric digits (0–9).');
      return;
    }

    if (isSignup) {
      if (password !== confirmPassword) {
        setError('Passwords do not match. Re-enter the same 8-digit password.');
        return;
      }
      const res = createAccount({ name, email, password, role });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setSuccessMsg(`Welcome, ${res.user.name}! Your demo account is ready.`);
      setTimeout(() => navigate('/dashboard'), 650);
    } else {
      const res = signIn({ email, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setSuccessMsg(`Signed in as ${res.user.name}. Redirecting to dashboard...`);
      setTimeout(() => navigate('/dashboard'), 550);
    }
  };

  return (
    <section className="auth-band pattern-grid-light">
      <div className="container">
        <div className="auth-shell">
          {/* Left Dark 3D Visual Showcase Panel */}
          <div className="auth-visual-panel pattern-grid-dark">
            <div className="auth-visual-glow" aria-hidden="true" />
            <div className="auth-visual-top">
              <Badge variant="cyan" theme="dark" icon={Sparkles}>
                EduPulse Member Portal
              </Badge>
              <h2>
                Save scenarios &amp; unlock your{' '}
                <span className="text-gradient-bright">personal analytics space</span>
              </h2>
              <p>
                Sign in or create an account with a quick <strong>8-digit numeric password</strong>{' '}
                to personalize your dashboard greeting and demo experience.
              </p>
            </div>

            <div className="auth-3d-stage">
              <Hero3DOrb size="sm" label="8-DIGIT PIN" />
            </div>

            <div className="auth-visual-perks">
              <div>
                <CheckCircle2 size={16} color="#34d399" />
                <span>Instant local account creation (zero email wait)</span>
              </div>
              <div>
                <CheckCircle2 size={16} color="#22d3ee" />
                <span>Strict 8-digit numeric password validation</span>
              </div>
              <div>
                <FlaskConical size={16} color="#a5b4fc" />
                <span>Demo mode: stored only in your browser&apos;s localStorage</span>
              </div>
            </div>
          </div>

          {/* Right Light Interactive Auth Form */}
          <div className="auth-form-panel">
            <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={!isSignup}
                className={`auth-mode-tab ${!isSignup ? 'is-active' : ''}`}
                onClick={() => handleSwitchMode('signin')}
              >
                <LogIn size={16} aria-hidden="true" />
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isSignup}
                className={`auth-mode-tab ${isSignup ? 'is-active' : ''}`}
                onClick={() => handleSwitchMode('signup')}
              >
                <UserPlus size={16} aria-hidden="true" />
                Create Account
              </button>
            </div>

            <div className="auth-heading">
              <h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1>
              <p>
                {isSignup
                  ? 'Set up a demo profile with a unique 8-digit numeric password.'
                  : 'Enter your email and 8-digit password to continue.'}
              </p>
            </div>

            {error && (
              <div className="auth-alert is-error" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="auth-alert is-success" role="status">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              {isSignup && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full Name</label>
                  <div className="auth-input-box">
                    <User size={17} className="auth-input-icon" aria-hidden="true" />
                    <input
                      id="auth-name"
                      type="text"
                      placeholder="e.g. Aarav Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email Address</label>
                <div className="auth-input-box">
                  <Mail size={17} className="auth-input-icon" aria-hidden="true" />
                  <input
                    id="auth-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {isSignup && (
                <div className="auth-field">
                  <label htmlFor="auth-role">Role</label>
                  <div className="auth-role-pills">
                    {['Student', 'Educator', 'Advisor'].map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`auth-role-pill ${role === item ? 'is-active' : ''}`}
                        onClick={() => setRole(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="auth-password">8-Digit Password</label>
                  <span className={`auth-digit-counter tabular ${passwordValid ? 'is-ok' : ''}`}>
                    {digitsEntered} / 8 digits
                  </span>
                </div>
                <div className={`auth-input-box ${passwordValid ? 'is-valid' : ''}`}>
                  <KeyRound size={17} className="auth-input-icon" aria-hidden="true" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    inputMode="numeric"
                    pattern="\d{8}"
                    maxLength={8}
                    placeholder="Enter 8 digits (e.g. 12345678)"
                    value={password}
                    onChange={handlePasswordInput(setPassword)}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    required
                    className="tabular auth-pin-input"
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                {/* Visual 8-slot digit indicator */}
                <div className="auth-pin-slots" aria-hidden="true">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`auth-pin-slot ${idx < digitsEntered ? 'is-filled' : ''} ${passwordValid ? 'is-complete' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {isSignup && (
                <div className="auth-field">
                  <label htmlFor="auth-confirm">Confirm 8-Digit Password</label>
                  <div
                    className={`auth-input-box ${
                      confirmPassword.length === 8 && confirmPassword === password ? 'is-valid' : ''
                    }`}
                  >
                    <KeyRound size={17} className="auth-input-icon" aria-hidden="true" />
                    <input
                      id="auth-confirm"
                      type={showPassword ? 'text' : 'password'}
                      inputMode="numeric"
                      pattern="\d{8}"
                      maxLength={8}
                      placeholder="Re-enter your 8 digits"
                      value={confirmPassword}
                      onChange={handlePasswordInput(setConfirmPassword)}
                      autoComplete="new-password"
                      required
                      className="tabular auth-pin-input"
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="edu-btn edu-btn-primary edu-btn-lg auth-submit">
                <span>{isSignup ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>

            <div className="auth-footer-note">
              <span>
                {isSignup ? 'Already have an account?' : "Don't have an account yet?"}{' '}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => handleSwitchMode(isSignup ? 'signin' : 'signup')}
                >
                  {isSignup ? 'Sign in here' : 'Create one now'}
                </button>
              </span>
              <Link to="/" className="auth-back-link">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
