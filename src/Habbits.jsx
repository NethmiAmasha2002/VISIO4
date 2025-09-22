
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import BottomNavigation from './BottomNavigation';


import coralImage from './assets/coral.jpg'; // Coral reef image
import turtleImage from './assets/turtle.jpg'; // Sea turtle image
import guardianImage from './assets/guardian.jpg'; // Your mermaid image
import badgeImage from './assets/badge1.png';


const Habbits = () => {
  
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
          
          <h1 className="screen-title">Habit tracker</h1>
        </div>
      </div>
      
      <div className="main-content">
        <h2 className="page-title">Eco - friendly habits</h2>
        <p className="page-subtitle">Track your daily habits and see your positive impact on our planet.</p>
        
        <div className="progress-section">
          <h3>Weekly Progress</h3>
          <div className="progress-circle">
            <div className="circle-progress">65%</div>
          </div>
        </div>

        <div className="habits-list">
          <div className="habit-item">
            <div className="habit-info">
              <div className="habit-icon">🧴</div>
              <div className="habit-text">
              <span>Bring reusable bottle</span>
             <span className="habit-frequency">Daily</span>
            </div>
            </div>
            
            <div className="habit-toggle">
              <input type="checkbox" className="toggle" defaultChecked />
            </div>
          </div>
            

          <div className="habit-item">
            <div className="habit-info">
              <div className="habit-icon">🌱</div>
              <div className="habit-text">
              <span>Say no to plastic bottles</span>
              <span className="habit-frequency">Daily</span>
            </div>
            </div>
            <div className="habit-toggle">
              <input type="checkbox" className="toggle" />
            </div>
          </div>

          <div className="habit-item">
            <div className="habit-info">
              <div className="habit-icon">♻️</div>
              <div className="habit-text">
              <span>Mini beach cleanup</span>
              <span className="habit-frequency">Weekly goal</span>
            </div>
            </div>
            <div className="habit-toggle">
              <input type="checkbox" className="toggle" defaultChecked />
             
            </div>
          </div>
        </div>
        <div className=" text-align: center;  ">
          <div className="badge-earned">
            <div className="badge-icon">
  <img src={badgeImage} alt="Badge" />
        </div>
            <p className="badge-button">Seaster Badge Earned</p>
   <small className="badge-subtext">Complete 10 habbits daily this month!</small>
          </div>
           
        </div>
      </div>
    </div>
       <BottomNavigation/>
    </div>
  );
};

export default Habbits ;