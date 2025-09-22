import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';

import guardianImage from './assets/guardian.jpg';

const Guardian = () => {
  
     const navigate = useNavigate();

  

const handleClick = () => {
    navigate("/home");
  };
  


  return (
    <div className="app">
      <div className="guardian-screen">
      <div className="guardian-background">
        <img src={guardianImage} alt="Guardian" className="guardian-image" />
        <div className="guardian-overlay"></div>
      </div>
      <div className="guardian-content">
        <div className="pagination-dots">
          <div className="dot active"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
        <h2 className="guardian-title">Choose Your Guardian</h2>
        <div className="form-group">
          <input type="text" placeholder="Guardian Name" className="form-input guardian-input" />
        </div>
        <button className="btn-primary guardian-btn" onClick={handleClick}>
          Get Started
        </button>
      </div>
    </div>


    </div>
  );
};

export default Guardian ;