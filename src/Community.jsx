
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';
import BottomNavigation from './BottomNavigation';

import shoppingImage from './assets/shopping.jpg';
import coralImage from './assets/liam.jpg'; // Coral reef image
import sophiaImage from './assets/sophia.jpg'; // Sea turtle image
import guardianImage from './assets/maria.jpg'; // Your mermaid image
import samImage from './assets/sam.jpg';
import EthanImage from './assets/Ethan.jpg';
import liamImage from './assets/liam1.jpg';
import turtleImage from './assets/tutle3.jpg';
const Community = () => {
  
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
         
          <h1 className="screen-title">Community</h1>
        </div>
      </div>
      
      <div className="main-content">
        <div className="community-header">
          <h2>Ongoing Challenges</h2>
        </div>

        <div className="challenges-list">
          <div className="challenge-item">
            <div className="challenge-avatar">
              <img src={guardianImage} alt="Ocean Cleanup" className="challenge-image" />
            </div>
            <div className="challenge-info">
              <h4>Ocean Cleanup Challenge</h4>
              <div className="challenge-participants">
                <div className="participant-avatars">
                </div>
                <span className="leaderboard-text">100 points</span>
              </div>
            </div>
          </div>

          <div className="challenge-item">
            <div className="challenge-avatar">
              <img src={coralImage} alt="Plastic Reduction" className="challenge-image" />
            </div>
            <div className="challenge-info">
              <h4>Plastic Reduction Challenge</h4>
              <div className="challenge-participants">
                <span className="leaderboard-text">75 points</span>
              </div>
            </div>
          </div>
        </div>
<div className="leaderboard">
  <h2>Leaderboard</h2>

  <div className="leaderboard-item">
    <div className="user-info">
      <img src={liamImage} alt="Liam" className="user-avatar" />
      <div className="user-details">
        <span className="user-name">Liam</span>
        <span className="user-points">150 points</span>
      </div>
    </div>
    <div className="user-badge">🏅</div> {/* medal emoji */}
  </div>

  <div className="leaderboard-item">
    <div className="user-info">
      <img src={sophiaImage} alt="Sophia" className="user-avatar" />
      <div className="user-details">
        <span className="user-name">Sophia</span>
        <span className="user-points">125 points</span>
      </div>
    </div>
    <div className="user-badge">🥈</div>
  </div>

  <div className="leaderboard-item">
    <div className="user-info">
      <img src={EthanImage} alt="Ethan" className="user-avatar" />
      <div className="user-details">
        <span className="user-name">Ethan</span>
        <span className="user-points">100 points</span>
      </div>
    </div>
    <div className="user-badge">🥉</div>
  </div>

  <div className="leaderboard-item">
    <div className="user-info">
      <img src={samImage} alt="Sam" className="user-avatar" />
      <div className="user-details">
        <span className="user-name">Sam</span>
        <span className="user-points">75 points</span>
      </div>
    </div>
    <div className="user-badge">🎖️</div>
  </div>
</div>

<div className="button-container">
  <button className="action-button">Invite Friends</button>
  <button className="action-button">New Challenges</button>
</div>




        <div className="community-posts">
          <div className="post-item">
            <div className="post-header">
             <img src={sophiaImage} alt="Sam" className="user-avatar" />
             <p>Sophia</p>
            </div>
            <p className="post-content">
              Just finished a beach cleanup in Mount Lavania !Collected over 50 pounds of trash.who’s up for the next one.
            </p>
            <div className="post-actions">
              <button className="post-action">❤️ 12</button>
              <button className="post-action">💬 3</button>
            </div>
             <div className="picture">
             <img src={shoppingImage} alt="Sam"  />
            </div>
          </div>

          <div className="post-item">
            <div className="post-header">
            <div className="post-header">
             <img src={liamImage} alt="Sam" className="user-avatar" />
            <p>Liam</p>
            </div>
              
            </div>
            <p className="post-content">
              Anyone interested in a workshop on plastic waste?I can share tips and resources.
            </p>
            <div className="post-actions">
              <button className="post-action">❤️ 8</button>
              <button className="post-action">💬 2</button>
            </div>
          </div>
<div className="post-item">
            <div className="post-header">
             <img src={EthanImage} alt="Sam" className="user-avatar" />
             <p>Ethan</p>
            </div>
            <div className="picture">
             <img src={turtleImage} alt="Sam"  />
            </div>
            <div className="post-actions">
              <button className="post-action">❤️ 12</button>
              <button className="post-action">💬 3</button>
           
          </div>
</div>


        </div>
      </div>
    </div>
    <BottomNavigation/>
    </div>
  );
};

export default Community ;

