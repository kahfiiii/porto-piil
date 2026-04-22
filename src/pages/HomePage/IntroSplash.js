import React from 'react';
import './IntroSplash.css';

const IntroSplash = () => {
  return (
    <div className="intro-splash-container">
      {/* Group 23 - Main Text Group */}
      <div className="group-23">
        {/* PORTO Group */}
        <div className="porto-group">
          <span className="porto-text">P</span>
          <img src="/o.png" alt="O" className="porto-logo" />
          <span className="porto-text">RTO</span>
        </div>

        {/* FOLIO Group */}
        <div className="folio-group">
          <div className="folio-text-wrapper">
            <span className="folio-text">FOLIO</span>
            <img src="/badge.png" alt="Badge" className="folio-badge" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroSplash;
