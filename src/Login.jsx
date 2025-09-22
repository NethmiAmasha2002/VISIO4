import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import loginImage from './assets/welcome.jpg'; // Your underwater 

const Login = () => {
  
     const navigate = useNavigate();

  

const handleClick = () => {
    navigate("/signup");
  };

  
const handleClick1 = () => {
    navigate("/login");
  };

  const handleClick2 = () => {
    navigate("/home");
  };


  return (
    <div className="app">
      <div className="auth-screen">
      <div className="auth-background">
        <img src={loginImage} alt="Login" className="auth-image" />
        <div className="auth-overlay"></div>
      </div>
      <div className="auth-content">
        <div className="auth-form">
          <h2 className="auth-title">Log in</h2>
          <p className="auth-subtitle">
            Don't have an account? 
            <button className="link-btn" onClick={handleClick}>
              Sign up
            </button>
          </p>
          <div className="form-group">
            <input type="text" placeholder="username" className="form-input" />
          </div>
          <div className="form-group">
            <input type="password" placeholder="password" className="form-input" />
          </div>
          <button className="btn-primary" onClick={handleClick2}>
            Log in
          </button>
          <p className="forgot-text">
            Forgot password? <span className="link-text">Reset</span>
          </p>
          <div className="checkbox-group">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>
        </div>
      </div>
    </div>

    </div>
  );
};

export default Login;