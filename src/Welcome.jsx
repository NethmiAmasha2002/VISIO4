import React, { useState, useEffect } from 'react';
import './App.css';
import { useNavigate } from "react-router-dom";

import welcomeImage from './assets/welcome.jpg'; // Your underwate

const Welcome = () => {

  const navigate = useNavigate();

  

const handleClick = () => {
    navigate("/signup");
  };

  
const handleClick1 = () => {
    navigate("/login");
  };
 

  return (
    <div className="app">
      <div className="auth-screen">
      <div className="auth-background">
        <img src={welcomeImage} alt="Welcome" className="auth-image" />
        <div className="auth-overlay"></div>
      </div>
      <div className="auth-content welcome-content">
        <h1 className="welcome-title">Welcome to BLUORA!</h1>
        <div className="auth-buttons">
          <button className="btn-primary" onClick={handleClick}>
            Sign Up
          </button>
          <button className="btn-link" onClick={handleClick1}>
            Log in
          </button>
          <div className="divider">or</div>
          <button className="btn-social google">
            <span className="social-icon">G</span>
            Continue with Google
          </button>
          <button className="btn-social facebook">
            <span className="social-icon">f</span>
            Continue with Facebook
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Welcome;