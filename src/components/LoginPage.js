import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple authentication logic
    if (formData.email && formData.password) {
      setIsAuthenticated(true);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {/* Left Panel - Branding */}
        <div className="left-panel">
          <div className="branding-content">
            <div className="sun-icon">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="25" stroke="#000" strokeWidth="2" fill="none"/>
                <circle cx="30" cy="30" r="8" fill="#000"/>
                <line x1="30" y1="5" x2="30" y2="15" stroke="#000" strokeWidth="2"/>
                <line x1="30" y1="45" x2="30" y2="55" stroke="#000" strokeWidth="2"/>
                <line x1="5" y1="30" x2="15" y2="30" stroke="#000" strokeWidth="2"/>
                <line x1="45" y1="30" x2="55" y2="30" stroke="#000" strokeWidth="2"/>
                <line x1="12.5" y1="12.5" x2="19.5" y2="19.5" stroke="#000" strokeWidth="2"/>
                <line x1="40.5" y1="40.5" x2="47.5" y2="47.5" stroke="#000" strokeWidth="2"/>
                <line x1="47.5" y1="12.5" x2="40.5" y2="19.5" stroke="#000" strokeWidth="2"/>
                <line x1="19.5" y1="40.5" x2="12.5" y2="47.5" stroke="#000" strokeWidth="2"/>
              </svg>
            </div>
            <div className="brand-text">
              <h1>Sunflow</h1>
              <h2>Inventory</h2>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="right-panel">
          <div className="login-form-container">
            <h2 className="login-title">Welcome Back!</h2>
            <p className="login-subtitle">Please sign in to your account</p>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                />
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="login-button">
                Sign In
              </button>

              <div className="signup-link">
                <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
