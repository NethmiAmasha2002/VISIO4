// import React, { useState, useEffect } from 'react';
// import './App.css';

// // Replace these with your actual images - place them in src/assets/ folder
// import splashImage from './assets/splash.jpg'; // Your blue underwater figure image
// import welcomeImage from './assets/welcome.jpg'; // Your underwater coral scene
// import signupImage from './assets/welcome.jpg'; // Your underwater coral scene
// import loginImage from './assets/welcome.jpg'; // Your underwater coral scene  
// import guardianImage from './assets/guardian.jpg'; // Your mermaid image
// import coralImage from './assets/coral.jpg'; // Coral reef image
// import turtleImage from './assets/turtle.jpg'; // Sea turtle image

// const App = () => {
//   const [currentScreen, setCurrentScreen] = useState('splash');
//   const [splashAnimationPhase, setSplashAnimationPhase] = useState('initial');
//   const [activeTab, setActiveTab] = useState('home');
//   const [userName, setUserName] = useState('Maria');
//   const [showChallenges, setShowChallenges] = useState(false);

//   // Splash screen animation
//   useEffect(() => {
//     if (currentScreen === 'splash') {
//       const timer1 = setTimeout(() => setSplashAnimationPhase('fadeIn'), 300);
//       const timer2 = setTimeout(() => setSplashAnimationPhase('imageLoaded'), 800);
//       const timer3 = setTimeout(() => setSplashAnimationPhase('titleShow'), 1500);
//       const timer4 = setTimeout(() => setCurrentScreen('welcome'), 4000);

//       return () => {
//         clearTimeout(timer1);
//         clearTimeout(timer2);
//         clearTimeout(timer3);
//         clearTimeout(timer4);
//       };
//     }
//   }, [currentScreen]);

//   // Splash Screen
//   const SplashScreen = () => (
//     <div className={`splash-screen ${splashAnimationPhase}`}>
//       <div className="image-container">
//         <img src={splashImage} alt="Bluora Splash" className="splash-image" />
//         <div className="image-overlay"></div>
//       </div>
//       <div className="particles">
//         {Array.from({ length: 15 }).map((_, index) => (
//           <div key={index} className="particle" style={{
//             left: `${Math.random() * 100}%`,
//             top: `${Math.random() * 100}%`,
//             animationDelay: `${Math.random() * 3}s`,
//             animationDuration: `${2 + Math.random() * 2}s`
//           }}></div>
//         ))}
//       </div>
//       <div className="title-container">
//         <h1 className="title">BLUORA</h1>
//         <div className="title-underline"></div>
//       </div>
//     </div>
//   );

//   // Welcome Screen
//   const WelcomeScreen = () => (
//     <div className="auth-screen">
//       <div className="auth-background">
//         <img src={welcomeImage} alt="Welcome" className="auth-image" />
//         <div className="auth-overlay"></div>
//       </div>
//       <div className="auth-content welcome-content">
//         <h1 className="welcome-title">Welcome to BLUORA!</h1>
//         <div className="auth-buttons">
//           <button className="btn-primary" onClick={() => setCurrentScreen('signup')}>
//             Sign Up
//           </button>
//           <button className="btn-link" onClick={() => setCurrentScreen('login')}>
//             Log in
//           </button>
//           <div className="divider">or</div>
//           <button className="btn-social google">
//             <span className="social-icon">G</span>
//             Continue with Google
//           </button>
//           <button className="btn-social facebook">
//             <span className="social-icon">f</span>
//             Continue with Facebook
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   // Sign Up Screen
//   const SignUpScreen = () => (
//     <div className="auth-screen">
//       <div className="auth-background">
//         <img src={signupImage} alt="Sign Up" className="auth-image" />
//         <div className="auth-overlay"></div>
//       </div>
//       <div className="auth-content">
//         <div className="auth-form">
//           <h2 className="auth-title">Sign Up</h2>
//           <p className="auth-subtitle">
//             Already have an account? 
//             <button className="link-btn" onClick={() => setCurrentScreen('login')}>
//               Log in
//             </button>
//           </p>
//           <div className="form-group">
//             <input type="text" placeholder="username" className="form-input" />
//           </div>
//           <div className="form-group">
//             <input type="email" placeholder="email" className="form-input" />
//           </div>
//           <div className="form-group">
//             <input type="password" placeholder="password" className="form-input" />
//           </div>
//           <button className="btn-primary" onClick={() => setCurrentScreen('guardian')}>
//             Sign Up
//           </button>
//           <p className="terms-text">
//             By signing up you agree to our <span className="link-text">Privacy Policy</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );

//   // Login Screen
//   const LoginScreen = () => (
//     <div className="auth-screen">
//       <div className="auth-background">
//         <img src={loginImage} alt="Login" className="auth-image" />
//         <div className="auth-overlay"></div>
//       </div>
//       <div className="auth-content">
//         <div className="auth-form">
//           <h2 className="auth-title">Log in</h2>
//           <p className="auth-subtitle">
//             Don't have an account? 
//             <button className="link-btn" onClick={() => setCurrentScreen('signup')}>
//               Sign up
//             </button>
//           </p>
//           <div className="form-group">
//             <input type="text" placeholder="username" className="form-input" />
//           </div>
//           <div className="form-group">
//             <input type="password" placeholder="password" className="form-input" />
//           </div>
//           <button className="btn-primary" onClick={() => setCurrentScreen('home')}>
//             Log in
//           </button>
//           <p className="forgot-text">
//             Forgot password? <span className="link-text">Reset</span>
//           </p>
//           <div className="checkbox-group">
//             <input type="checkbox" id="remember" />
//             <label htmlFor="remember">Remember me</label>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Guardian Selection Screen
//   const GuardianScreen = () => (
//     <div className="guardian-screen">
//       <div className="guardian-background">
//         <img src={guardianImage} alt="Guardian" className="guardian-image" />
//         <div className="guardian-overlay"></div>
//       </div>
//       <div className="guardian-content">
//         <div className="pagination-dots">
//           <div className="dot active"></div>
//           <div className="dot"></div>
//           <div className="dot"></div>
//         </div>
//         <h2 className="guardian-title">Choose Your Guardian</h2>
//         <div className="form-group">
//           <input type="text" placeholder="Guardian Name" className="form-input guardian-input" />
//         </div>
//         <button className="btn-primary guardian-btn" onClick={() => setCurrentScreen('home')}>
//           Get Started
//         </button>
//       </div>
//     </div>
//   );

//   // Home Screen
//   const HomeScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Home</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <div className="greeting">
//           <h2>Hi {userName}!</h2>
//         </div>
        
//         <div className="news-section">
//           <div className="section-header">
//             <h3>Conservation News</h3>
//             <button className="arrow-btn">›</button>
//           </div>
//           <div className="news-cards">
//             <div className="news-card">
//               <img src={coralImage} alt="Coral Reef" />
//               <p>Coral Reef Restoration efforts</p>
//             </div>
//             <div className="news-card">
//               <img src={turtleImage} alt="Sea Turtle" />
//               <p>Sea turtles conservation updates</p>
//             </div>
//           </div>
//         </div>

//         <div className="eco-tip-section">
//           <h3>Daily Eco-tip</h3>
//           <div className="eco-tip-card">
//             <p>Choose reusable bags, cups and containers to reduce single-use plastics.</p>
//             <p className="tip-subtitle">Every small choice makes a big difference for our oceans.</p>
//           </div>
//         </div>

//         <div className="challenges-section">
//           <h3>Your Eco-Challenges</h3>
//           <div className="challenge-card">
//             <h4>Plastic Reduction Challenge</h4>
//             <p>Reduce your plastic use by 50% this month.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Learn Screen
//   const LearnScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Learn</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <h2 className="page-title">Dive into Knowledge</h2>
        
//         <div className="learn-card">
//           <div className="learn-content">
//             <h3>Ocean Conservation</h3>
//             <p>Discover the vital importance of ocean conservation including the challenges of coral ecosystems and the threats they face.</p>
//             <button className="learn-btn">START</button>
//           </div>
//           <img src={coralImage} alt="Ocean Conservation" className="learn-image" />
//         </div>

//         <div className="learn-card">
//           <div className="learn-content">
//             <h3>Marine Species Spotlight</h3>
//             <p>Learn the fascinating world of marine life, from the smallest plankton to the largest whales and sharks.</p>
//             <button className="learn-btn">EXPLORE</button>
//           </div>
//           <img src={turtleImage} alt="Marine Species" className="learn-image" />
//         </div>

//         <div className="learn-card">
//           <div className="learn-content">
//             <h3>Eco-friendly Habits</h3>
//             <p>Simple everyday changes to reduce your impact on the environment and contribute to ocean preservation.</p>
//             <button className="learn-btn">LEARN</button>
//           </div>
//           <img src={guardianImage} alt="Eco Habits" className="learn-image" />
//         </div>

//         <div className="quiz-section">
//           <h3>Quizzes</h3>
//           <div className="quiz-card">
//             <div className="quiz-content">
//               <h4>Ocean Conservation Quiz</h4>
//               <p>Test your knowledge about ocean conservation and marine ecosystems</p>
//               <button className="quiz-btn">START QUIZ</button>
//             </div>
//           </div>
          
//           <div className="quiz-card">
//             <div className="quiz-content">
//               <h4>Marine Species Quiz</h4>
//               <p>Challenge yourself and learn about different marine species and their habitats</p>
//               <button className="quiz-btn">START QUIZ</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Habit Tracker Screen
//   const HabitTrackerScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Habit tracker</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <h2 className="page-title">Eco - friendly habits</h2>
//         <p className="page-subtitle">Track your daily habits and see your positive impact on our planet.</p>
        
//         <div className="progress-section">
//           <h3>Weekly Progress</h3>
//           <div className="progress-circle">
//             <div className="circle-progress">65%</div>
//           </div>
//         </div>

//         <div className="habits-list">
//           <div className="habit-item">
//             <div className="habit-info">
//               <div className="habit-icon">♻️</div>
//               <span>Bring reusable bottle</span>
//             </div>
//             <div className="habit-toggle">
//               <input type="checkbox" className="toggle" defaultChecked />
//             </div>
//           </div>

//           <div className="habit-item">
//             <div className="habit-info">
//               <div className="habit-icon">🌱</div>
//               <span>Say no to plastic bottles</span>
//             </div>
//             <div className="habit-toggle">
//               <input type="checkbox" className="toggle" />
//             </div>
//           </div>

//           <div className="habit-item">
//             <div className="habit-info">
//               <div className="habit-icon">🏖️</div>
//               <span>Mini beach cleanup</span>
//             </div>
//             <div className="habit-toggle">
//               <input type="checkbox" className="toggle" defaultChecked />
//             </div>
//           </div>
//         </div>

//         <div className="badge-section">
//           <div className="badge-earned">
//             <div className="badge-icon">👑</div>
//             <p>Rookie Badge Earned</p>
//             <small>Complete 5 streaks daily</small>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Profile Screen
//   const ProfileScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Profile</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <div className="profile-header">
//           <div className="profile-avatar">
//             <img src={guardianImage} alt="Profile" className="avatar-image" />
//           </div>
//           <h2 className="profile-name">{userName} sans</h2>
//           <p className="profile-progress">100% Progress</p>
//         </div>

//         <div className="achievements-section">
//           <h3>Achievements</h3>
//           <div className="achievements-grid">
//             <div className="achievement-badge active">
//               <span className="badge-emoji">🏆</span>
//               <p>Plastic Free</p>
//             </div>
//             <div className="achievement-badge active">
//               <span className="badge-emoji">♻️</span>
//               <p>Reef Guardian</p>
//             </div>
//             <div className="achievement-badge active">
//               <span className="badge-emoji">🌊</span>
//               <p>Beach Cleanup</p>
//             </div>
//           </div>
//         </div>

//         <div className="stats-section">
//           <h3>Personal Stats</h3>
//           <div className="stats-grid">
//             <div className="stat-item">
//               <div className="stat-icon">⚖️</div>
//               <div className="stat-info">
//                 <span className="stat-number">15 Kg</span>
//                 <span className="stat-label">Plastic Saved</span>
//               </div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-icon">🗓️</div>
//               <div className="stat-info">
//                 <span className="stat-number">42</span>
//                 <span className="stat-label">Streak Counts</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="preferences-section">
//           <h3>Preferences</h3>
//           <div className="preference-item">
//             <span>Notifications</span>
//             <input type="checkbox" className="toggle" defaultChecked />
//           </div>
//           <div className="preference-item">
//             <span>Daily Reminders</span>
//             <input type="checkbox" className="toggle" defaultChecked />
//           </div>
//           <div className="preference-item">
//             <span>Dark Theme</span>
//             <input type="checkbox" className="toggle" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Community Screen
//   const CommunityScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Community</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <div className="community-header">
//           <h2>Ongoing Challenges</h2>
//         </div>

//         <div className="challenges-list">
//           <div className="challenge-item">
//             <div className="challenge-avatar">
//               <img src={guardianImage} alt="Ocean Cleanup" className="challenge-image" />
//             </div>
//             <div className="challenge-info">
//               <h4>Ocean Cleanup Challenge</h4>
//               <div className="challenge-participants">
//                 <div className="participant-avatars">
//                   <div className="participant-avatar">M</div>
//                   <div className="participant-avatar">E</div>
//                   <div className="participant-avatar">S</div>
//                 </div>
//                 <span className="leaderboard-text">Leaderboard</span>
//               </div>
//               <div className="challenge-ranking">
//                 <span className="rank">🥇 Maria</span>
//                 <span className="rank">🥈 Ethan</span>
//                 <span className="rank">🥉 Sam</span>
//               </div>
//             </div>
//           </div>

//           <div className="challenge-item">
//             <div className="challenge-avatar">
//               <img src={coralImage} alt="Plastic Reduction" className="challenge-image" />
//             </div>
//             <div className="challenge-info">
//               <h4>Plastic Reduction Challenge</h4>
//               <div className="challenge-participants">
//                 <div className="participant-avatars">
//                   <div className="participant-avatar">S</div>
//                   <div className="participant-avatar">E</div>
//                 </div>
//                 <span className="leaderboard-text">Leaderboard</span>
//               </div>
//               <div className="challenge-ranking">
//                 <span className="rank">🥇 Sofia</span>
//                 <span className="rank">🥈 Ethan</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="community-posts">
//           <div className="post-item">
//             <div className="post-header">
//               <div className="post-avatar">E</div>
//               <div className="post-info">
//                 <span className="post-author">Ethan</span>
//                 <span className="post-time">2h</span>
//               </div>
//             </div>
//             <p className="post-content">
//               Just finished a beach cleanup session! Collected 5kg of plastic waste and found some interesting shells along the way.
//             </p>
//             <div className="post-actions">
//               <button className="post-action">❤️ 12</button>
//               <button className="post-action">💬 3</button>
//             </div>
//           </div>

//           <div className="post-item">
//             <div className="post-header">
//               <div className="post-avatar">S</div>
//               <div className="post-info">
//                 <span className="post-author">Sofia</span>
//                 <span className="post-time">4h</span>
//               </div>
//             </div>
//             <p className="post-content">
//               Switched to bamboo products completely this month! Small changes, big impact on our environment.
//             </p>
//             <div className="post-actions">
//               <button className="post-action">❤️ 8</button>
//               <button className="post-action">💬 2</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Seasonal Updates Screen
//   const SeasonalScreen = () => (
//     <div className="main-screen">
//       <div className="main-header">
//         <div className="status-bar">
//           <span className="time">11:17</span>
//           <div className="status-icons">
//             <span className="signal">📶</span>
//             <span className="battery">🔋</span>
//           </div>
//         </div>
//         <div className="app-header">
//           <button className="menu-btn">☰</button>
//           <h1 className="screen-title">Seasonal Updates</h1>
//         </div>
//       </div>
      
//       <div className="main-content">
//         <h2 className="page-title">Current Events</h2>
        
//         <div className="event-card earth-day">
//           <div className="event-content">
//             <h3>Earth Day Celebration</h3>
//             <p>Join the global movement for the third annual Earth Day. Participate in local cleanup events and learn about our environment.</p>
//           </div>
//           <div className="event-image">
//             <img src={guardianImage} alt="Earth Day" />
//           </div>
//         </div>

//         <div className="event-card ocean-day">
//           <div className="event-content">
//             <h3>World Oceans Day</h3>
//             <p>Celebrate all things ocean! Every year on June 8th, World Oceans Day reminds everyone of the major role the oceans play in everyday life.</p>
//           </div>
//           <div className="event-image">
//             <img src={coralImage} alt="Ocean Day" />
//           </div>
//         </div>

//         <div className="event-card beach-cleanup">
//           <div className="event-content">
//             <h3>Summer Beach Cleanup</h3>
//             <p>Join local beach cleanup events! Take action to protect marine life, help keep our oceans clean and learn something new.</p>
//           </div>
//           <div className="event-image">
//             <img src={turtleImage} alt="Beach Cleanup" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Navigation Component
//   const BottomNavigation = () => (
//     <div className="bottom-nav">
//       <button 
//         className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
//         onClick={() => setActiveTab('home')}
//       >
//         <span className="nav-icon">🏠</span>
//       </button>
//       <button 
//         className={`nav-item ${activeTab === 'learn' ? 'active' : ''}`}
//         onClick={() => setActiveTab('learn')}
//       >
//         <span className="nav-icon">🎓</span>
//       </button>
//       <button 
//         className={`nav-item ${activeTab === 'habits' ? 'active' : ''}`}
//         onClick={() => setActiveTab('habits')}
//       >
//         <span className="nav-icon">📋</span>
//       </button>
//       <button 
//         className={`nav-item ${activeTab === 'community' ? 'active' : ''}`}
//         onClick={() => setActiveTab('community')}
//       >
//         <span className="nav-icon">👥</span>
//       </button>
//       <button 
//         className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
//         onClick={() => setActiveTab('profile')}
//       >
//         <span className="nav-icon">👤</span>
//       </button>
//     </div>
//   );

//   // Main App with Navigation
//   const MainApp = () => (
//     <div className="app-container">
//       {activeTab === 'home' && <HomeScreen />}
//       {activeTab === 'learn' && <LearnScreen />}
//       {activeTab === 'habits' && <HabitTrackerScreen />}
//       {activeTab === 'community' && <CommunityScreen />}
//       {activeTab === 'profile' && <ProfileScreen />}
//       <BottomNavigation />
//     </div>
//   );

//   // Render current screen
//   const renderScreen = () => {
//     switch (currentScreen) {
//       case 'splash':
//         return <SplashScreen />;
//       case 'welcome':
//         return <WelcomeScreen />;
//       case 'signup':
//         return <SignUpScreen />;
//       case 'login':
//         return <LoginScreen />;
//       case 'guardian':
//         return <GuardianScreen />;
//       case 'home':
//       case 'learn':
//       case 'habits':
//       case 'community':
//       case 'profile':
//         return <MainApp />;
//       default:
//         return <SplashScreen />;
//     }
//   };

//   return (
//     <div className="app">
//       {renderScreen()}
//     </div>
//   );
// };

// export default App;





//src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SignUpScreen from "./Signup";
import './App.css'
import SplashScreen from "./SplashScreen";
import Welcome from "./Welcome";
import Login from "./Login";
import Guardian from "./Guardian";
import FirstLogin from "./FirstLogin";
import HomeScreen from "./Home";
import Learn from "./Learn";
import Habbits from "./Habbits";
import Community from "./Community";
import Profile from "./Profile";
import Seasonal from "./seasonal";

function App() {
  return (
    <div className="app">
    <Router>

      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/signup" element={<SignUpScreen/>} />
        <Route path="/welcome" element={<Welcome/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/firstlog" element={<FirstLogin/>} />
        <Route path="/guardian" element={<Guardian/>} />
        <Route path="/home" element={<HomeScreen/>} />
        <Route path="/learn" element={<Learn/>} />
        <Route path="/habits" element={<Habbits/>} />
        <Route path="/community" element={<Community/>} />
         <Route path="/profile" element={<Profile/>} />
          <Route path="/seasonal" element={<Seasonal/>} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
