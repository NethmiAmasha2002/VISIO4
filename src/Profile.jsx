

import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import BottomNavigation from './BottomNavigation';

import plasticFreeBadge from './assets/1ne.png';
import FreeBadge from './assets/2n.png';
import coralImage from './assets/coral.jpg'; // Coral reef image
import turtleImage from './assets/turtle.jpg'; // Sea turtle image
import guardianImage from './assets/guardian.jpg'; // Your mermaid image
import mariaImage from './assets/maria.jpg'; 
import Badge from './assets/3n.png';
import plasticIcon from './assets/save.jpg';
import streakIcon from './assets/right.jpg';

import { FaMedal, FaCrown, FaTrophy } from "react-icons/fa";
const Profile = () => {
  
     const navigate = useNavigate();

  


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
        <div className="app-header">
          
          <h1 className="screen-title">Profile</h1>
        </div>
      </div>
      
      <div className="main-content">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src={mariaImage} alt="Profile" className="avatar-image" />
          </div>
          <h2 className="profile-name"> Maria sans</h2>
           <h4 className="profile"> Ocean Guardian Name</h4>
          <p className="profile-progress">100+ Projects</p>
        </div>

        <div className="achievements-section">
          <h3>Achievements</h3>
          <div className="achievements-grid">
  <div className="achievement-badge active">
    <img
      src={plasticFreeBadge}   // import or use a URL
      alt="Plastic Free Badge"
      className="badge-image"
    />
    <p>Plastic Free</p>
  </div>


            <div className="achievement-badge active">
           
    <img
      src={FreeBadge}   // import or use a URL
      alt="Plastic Free Badge"
      className="badge-image"
    />
              <p>Reef Guardian</p>
            </div>
            <div className="achievement-badge active">
              <img
      src={Badge}   // import or use a URL
      alt="Plastic Free Badge"
      className="badge-image"
    />
              <p>Beach Cleanup</p>
            </div>
          </div>
        </div>

<div className="stats-section">
  <h3>Personal Stats</h3>
  <div className="stats-grid">
    <div className="stat-item left">
      <img src={plasticIcon} alt="Plastic Saved" className="stat-icon-img" />
      <div className="stat-info">
        <span className="stat-number">15 Kg</span>
        <span className="stat-label">Plastic Saved</span>
      </div>
    </div>

    <div className="stat-item right">
      <img src={streakIcon} alt="Streak Counts" className="stat-icon-img" />
      <div className="stat-info">
        <span className="stat-number">42</span>
        <span className="stat-label">Streak Counts</span>
      </div>
    </div>
  </div>
</div>




        <div className="preferences-section">
          <h3>Preferences</h3>
         <div className="preference-item">
 
  <span>🔔 Notifications</span>
  <input type="checkbox" className="toggle" defaultChecked />
</div>
          <div className="preference-item">
            <span>🌙 Dark Theme</span>
            <input type="checkbox" className="toggle" />
          </div>
        </div>
      </div>
    </div>
        <BottomNavigation/>
    </div>
  );
};

export default Profile ;