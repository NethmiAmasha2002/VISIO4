// import React, { useState, useEffect } from 'react';
// import { useNavigate } from "react-router-dom";
// import './App.css';
// import loginImage from './assets/welcome.jpg'; // Your underwater 

// const Navigate = () => {
  
//      const navigate = useNavigate();

  

// const handleClick = () => {
//     navigate("/guardian");
//   };



//   return (
    
//     // Navigation Component
//         <div className="bottom-nav">
//           <button 
//             className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
//             onClick={handleClick}
//           >
//             <span className="nav-icon">🏠</span>
//           </button>
//           <button 
//             className={`nav-item ${activeTab === 'learn' ? 'active' : ''}`}
//             onClick={() => setActiveTab('learn')}
//           >
//             <span className="nav-icon">🎓</span>
//           </button>
//           <button 
//             className={`nav-item ${activeTab === 'habits' ? 'active' : ''}`}
//             onClick={() => setActiveTab('habits')}
//           >
//             <span className="nav-icon">📋</span>
//           </button>
//           <button 
//             className={`nav-item ${activeTab === 'community' ? 'active' : ''}`}
//             onClick={() => setActiveTab('community')}
//           >
//             <span className="nav-icon">👥</span>
//           </button>
//           <button 
//             className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
//             onClick={() => setActiveTab('profile')}
//           >
//             <span className="nav-icon">👤</span>
//           </button>
//         </div>
    
    
//   );
// };

// export default Navigate;



import React from 'react';
import { NavLink } from "react-router-dom";
import './App.css';

const Navigate = () => {
  return (
    <div className="bottom-nav">
      <NavLink 
        to="/home" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">🏠</span>
      </NavLink>

      <NavLink 
        to="/learn" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">🎓</span>
      </NavLink>

      <NavLink 
        to="/habits" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">📋</span>
      </NavLink>

      <NavLink 
        to="/community" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">👥</span>
      </NavLink>

      <NavLink 
        to="/profile" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">👤</span>
      </NavLink>
    </div>
  );
};

export default Navigate;
