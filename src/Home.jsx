import React, { useState, useEffect } from 'react';
import './App.css';

// Replace these with your actual images - place them in src/assets/ folder

import coralImage from './assets/coral.jpg'; // Coral reef image
import turtleImage from './assets/turtle.jpg'; // Sea turtle image
import Navigate from './BottomNavigation';

const HomeScreen = () => {
  

  return (
    <div className="app">
      <div className="main-screen">
      <div className="main-header">
        <div className="status-bar">
          <span className="time">11:17</span>
          <div className="status-icons">
            <span className="signal">📶</span>
            <span className="battery">🔋</span>
          </div>
        </div>
       <div className="screen-wrapper">
  <h2 className="screen-title">Home</h2>
</div>

      </div>
      
      <div className="main-content">
        <div className="greeting">
          <h2>Hi Mariya!</h2>
        </div>
        
        <div className="news-section">
          <div className="section-header">
            <h3>Conservation News</h3>
            <button className="arrow-btn">›</button>
          </div>
          <div className="news-cards">
            <div className="news-card">
              <img src={coralImage} alt="Coral Reef" />
              <p>Coral Reef Restoration efforts</p>
            </div>
            <div className="news-card">
              <img src={turtleImage} alt="Sea Turtle" />
              <p>Sea turtles conservation updates</p>
            </div>
          </div>
        </div>

        <div className="eco-tip-section">
          <h3>Daily Eco-tip</h3>
          <div className="eco-tip-card">
            <p>Choose reusable bags, cups and containers to reduce single-use plastics.</p>
            <p className="tip-subtitle">Every small choice makes a big difference for our oceans.</p>
          </div>
        </div>

        <div className="challenges-section">
          <h3>Your Eco-Challenges</h3>
          <div className="challenge-card">
            <p class="blue1">Ongoing</p>
            <h4>Plastic Reduction Challenge</h4>
            <p>Reduce your plastic use by 50% this month.</p>
          </div>
        </div>
      </div>
    </div>
    <Navigate/>
    </div>
  );
};

export default HomeScreen;