import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showWarmupMessage, setShowWarmupMessage] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setShowWarmupMessage(false);

    // Set a timer to show warmup message if request takes more than 2.5 seconds
    const timer = setTimeout(() => {
      setShowWarmupMessage(true);
    }, 2500);

    try {
      await login(username, password);
      clearTimeout(timer);
      navigate('/dashboard');
    } catch (err) {
      clearTimeout(timer);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
      setShowWarmupMessage(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">✦</span>
          <h1>Welcome Back</h1>
          <p>Sign in to your account</p>
        </div>
        {error && <div className="auth-error">{error}</div>}
        {showWarmupMessage && (
          <div className="auth-warning">
            <span className="warning-icon">⚡</span>
            <span>Waking up backend server. Please wait, this can take up to 30 seconds...</span>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-username">Username</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                id="login-username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
