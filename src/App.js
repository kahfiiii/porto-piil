import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage/HomePage';
import AboutPage from './pages/AboutPage/AboutPage';

function App() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const baseWidth = 1920;
      const baseHeight = 1080;
      
      // Calculate scale factor to match Figma's 'Fit width' mode
      const scaleFactor = width / baseWidth;
      setScale(scaleFactor);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="portfolio-page">
      {/* Fixed Scaled Navbar Wrapper */}
      <div 
        className="nav-scaling-wrapper" 
        style={{ 
          transform: `scale(${scale})`,
          width: '1920px',
          position: 'fixed',
          left: '50%',
          top: '0',
          transformOrigin: 'top center',
          marginLeft: '-960px',
          zIndex: 1000,
          pointerEvents: 'none' /* Allow clicks through the wrapper to content below if needed, but navbar itself will have pointerEvents auto */
        }}
      >
        <nav className="navbar" style={{ pointerEvents: 'auto' }}>
          <div className="nav-left-placeholder"></div> {/* Placeholder for centering */}
          <div className="nav-links">
            <Link to="/" className="nav-item active">Home</Link>
            <Link to="/about" className="nav-item">About Us</Link>
            <a href="#work" className="nav-item">Work</a>
            <a href="#uiux" className="nav-item">UI/UX</a>
          </div>
          <button className="cta-button">Let's Talk</button>
        </nav>
      </div>

      {/* Main Content Scaling Wrapper */}
      <div 
        className="scaling-wrapper" 
        style={{ 
          transform: `scale(${scale})`,
          width: '1920px',
          minHeight: '1080px',
          position: 'relative',
          left: '50%',
          transformOrigin: 'top center',
          marginLeft: '-960px',
          backgroundColor: '#F7F3F3'
        }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;