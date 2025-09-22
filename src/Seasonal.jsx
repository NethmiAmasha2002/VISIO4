


import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import BottomNavigation from './BottomNavigation';


import coralImage from './assets/oceanday.jpg'; // Coral reef image
import turtleImage from './assets/summer.jpg'; // Sea turtle image
import guardianImage from './assets/Earth.jpg'; // Your mermaid image


const Seasonal = () => {
  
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
         
          <h1 className="screen-title">Seasonal Updates</h1>
        </div>
      </div>
      
      <div className="main-content">
        <h2 className="page-title">Current Events</h2>
        
        <div className="event-card earth-day">
          <div className="event-content">
            <div className="event-image">
            <img src={guardianImage} alt="Earth Day" />
          </div>
            <h3>Earth Day Celebration</h3>
            <p>Join the global movement for the third annual Earth Day. Participate in local cleanup events and learn about our environment.</p>
          <p class="blue-text">April 22–May 5</p>
          </div>
          
        </div>

        <div className="event-card ocean-day">
          <div className="event-content">
             <div className="event-image">
            <img src={coralImage} alt="Ocean Day" />
          </div>
            <h3>World Oceans Day</h3>
            <p>Celebrate all things ocean! Every year on June 8th, World Oceans Day reminds everyone of the major role the oceans play in everyday life.</p>
          <p class="blue-text">August 18–June 10</p>
          </div>
         
        </div>

        <div className="event-card beach-cleanup">
          <div className="event-content">
             <div className="event-image">
            <img src={turtleImage} alt="Beach Cleanup" />
          </div>
            <h3>Summer Beach Cleanup</h3>
            <p>Join local beach cleanup events! Take action to protect marine life, help keep our oceans clean and learn something new.</p>
         <p class="blue-text">July 1–July 15</p>
          </div>
         
        </div>
      </div>
    </div>
 
    <BottomNavigation/>
    </div>
  );
};

export default Seasonal ;