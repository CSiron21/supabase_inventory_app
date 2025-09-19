import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SignupPage.css';

const SignupPage = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (formData.password === formData.confirmPassword && formData.email && formData.firstName && formData.lastName) {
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
    <div className="signup-container">
      <div className="signup-box">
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

        {/* Right Panel - Signup Form */}
        <div className="right-panel">
          <div className="signup-form-container">
            <h2 className="signup-title">Create Account</h2>
            <p className="signup-subtitle">Join Sunflow Inventory today</p>
            
            <form onSubmit={handleSubmit} className="signup-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last name"
                  />
                </div>
              </div>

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
                  placeholder="Create a password"
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Confirm your password"
                />
              </div>

              <div className="form-options">
                <label className="terms-agreement">
                  <input type="checkbox" required />
                  <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
                </label>
              </div>

              <button type="submit" className="signup-button">
                Create Account
              </button>

              <div className="login-link">
                <p>Already have an account? <Link to="/login">Sign in</Link></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
