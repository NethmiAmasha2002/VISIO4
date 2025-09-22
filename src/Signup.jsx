import React, { useState, useEffect } from 'react';
import './App.css';
import { useNavigate } from "react-router-dom";

import signupImage from './assets/welcome.jpg'; // Your underwater

const SignUpScreen = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [splashAnimationPhase, setSplashAnimationPhase] = useState('initial');
  const [activeTab, setActiveTab] = useState('home');
  const [userName, setUserName] = useState('Maria');
  const [showChallenges, setShowChallenges] = useState(false);

  // Splash screen animation
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer1 = setTimeout(() => setSplashAnimationPhase('fadeIn'), 300);
      const timer2 = setTimeout(() => setSplashAnimationPhase('imageLoaded'), 800);
      const timer3 = setTimeout(() => setSplashAnimationPhase('titleShow'), 1500);
      const timer4 = setTimeout(() => setCurrentScreen('welcome'), 4000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [currentScreen]);

  const navigate = useNavigate();
const handleClick1 = () => {
    navigate("/firstlog");
  };
  const handleClick2 = () => {
    navigate("/login");
  };


  return (
    <div className="auth-screen">
      <div className="auth-background">
        <img src={signupImage} alt="Sign Up" className="auth-image" />
        <div className="auth-overlay"></div>
      </div>
      <div className="auth-content">
        <div className="auth-form">
          <h2 className="auth-title">Sign Up</h2>
          <p className="auth-subtitle">
            Already have an account? 
            <button className="link-btn" onClick={handleClick2}>
              Log in
            </button>
          </p>
          <div className="form-group">
            <input type="text" placeholder="username" className="form-input" />
          </div>
          <div className="form-group">
            <input type="email" placeholder="email" className="form-input" />
          </div>
          <div className="form-group">
            <input type="password" placeholder="password" className="form-input" />
          </div>
          <button className="btn-primary" onClick={handleClick1}>
            Sign Up
          </button>
          <p className="terms-text">
            By signing up you agree to our <span className="link-text">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpScreen;