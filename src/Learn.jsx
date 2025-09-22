import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import BottomNavigation from './BottomNavigation';


import coralImage from './assets/coral2.jpg'; // Coral reef image
import turtleImage from './assets/turtle1.jpg'; // Sea turtle image
import guardianImage from './assets/sand.jpg'; // Your mermaid image
import oceanImage from './assets/ocean.jpg';
import jellyImage from './assets/jelly.jpg';
const Learn = () => {
  
     const navigate = useNavigate();

     const handleClick = () => {
    navigate("/seasonal");
  };
  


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
        <div className="screen-wrapper">
          <center>
  <h2  className="screen-title">Learn</h2>
  </center>
</div>
      </div>
      </div>
      
      <div className="main-content">
        <h2 className="page-title">Dive into Knowledge</h2>
        
        <div className="learn-card">
          <div className="learn-content">
            <img src={coralImage} alt="Ocean Conservation" className="learn-image" />
            <h3>Ocean Conservation</h3>
            <p>Discover the vital importance of ocean conservation including the challenges of coral ecosystems and the threats they face.</p>
            <button className="learn-btn" onClick={handleClick}>START</button>
          </div>
          
        </div>

        <div className="learn-card">
          <div className="learn-content">
             <img src={turtleImage} alt="Ocean Conservation" className="learn-image" />
            <h3>Marine Species Spotlight</h3>
            <p>Learn the fascinating world of marine life, from the smallest plankton to the largest whales and sharks.</p>
            <button className="learn-btn">EXPLORE</button>
          </div>
          
        </div>

        <div className="learn-card">
          <div className="learn-content">
            <img src={guardianImage} alt="Eco Habits" className="learn-image" />
            <h3>Eco-friendly Habits</h3>
            <p>Simple everyday changes to reduce your impact on the environment and contribute to ocean preservation.</p>
            <button className="learn-btn">LEARN</button>
          </div>
          
        </div>

        <div className="quiz-section">
          <h3>Quizzes</h3>
          <div className="quiz-card">
            <div className="quiz-content">
              <h4>Ocean Conservation Quiz</h4>
              <p>Test your knowledge about ocean conservation and marine ecosystems</p>
              <div className="quiz-action">
              <img src={oceanImage} alt="Eco Habits" className="image" />
              <button className="quiz-btn">START QUIZ</button>
             </div>
            </div>
          </div>
          
          <div className="quiz-card">
            <div className="quiz-content">
              <h4>Marine Species Quiz</h4>
              <p>Challenge yourself and learn about different marine species and their habitats</p>
                <div className="quiz-action">
              <img src={jellyImage} alt="Eco Habits" className="image" />
              <button className="quiz-btn">START QUIZ</button>
            </div>
             </div>
          </div>
        </div>
      </div>
    </div>
    <BottomNavigation/>
    </div>
  );
};

export default Learn ;