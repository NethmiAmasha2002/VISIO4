import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css';

// Replace these with your actual images - place them in src/assets/ folder
import splashImage from './assets/splash.jpg';

const SplashScreen = () => {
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

    useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome", { replace: true }); // ✅ navigate after 3s
    }, 4000);

    return () => clearTimeout(timer); // cleanup
  }, [navigate]);

  return (
    <div className={`splash-screen ${splashAnimationPhase}`}>
      <div className="image-container">
        <img src={splashImage} alt="Bluora Splash" className="splash-image" />
        <div className="image-overlay"></div>
      </div>
      <div className="particles">
        {Array.from({ length: 15 }).map((_, index) => (
          <div key={index} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}></div>
        ))}
      </div>
      <div className="title-container">
        <h1 className="title">BLUORA</h1>
        <div className="title-underline"></div>
      </div>
    </div>
  );
};

export default SplashScreen;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // ✅ import navigation hook
// import splashImage from "./assets/splash.jpg";
// import "./App.css";

// const SplashScreen = () => {
//   const [splashAnimationPhase, setSplashAnimationPhase] = useState("initial");
//   const navigate = useNavigate();

//   // Auto navigate after 3s
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       navigate("/welcome");
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, [navigate]);

//   // Click anywhere to skip immediately
// //   const handleClick = () => {
// //     navigate("/");
// //   };

//   return (
//     <div
//       className={`splash-screen ${splashAnimationPhase}`}
//  // ✅ handle click
//     >
//       <div className="image-container">
//         <img src={splashImage} alt="Bluora Splash" className="splash-image" />
//         <div className="image-overlay"></div>
//       </div>
//       <div className="particles">
//         {Array.from({ length: 15 }).map((_, index) => (
//           <div
//             key={index}
//             className="particle"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 2}s`,
//             }}
//           ></div>
//         ))}
//       </div>
//       <div className="title-container">
//         <h1 className="title">BLUORA</h1>
//         <div className="title-underline"></div>
//       </div>
//     </div>
//   );
// };

// export default SplashScreen;
