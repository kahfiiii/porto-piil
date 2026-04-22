import React from 'react';
import './AboutMeSection.css';

const AboutMeSection = () => {
  const profilePhotoStyle = {
    background: `url(/me.png) lightgray 50% / cover no-repeat`,
  };

  return (
    <section className="about-me-section">
      <div className="about-me-container">
        {/* Left Side: Photo and Software Logos */}
        <div className="about-me-left">
          <div className="photo-wrapper">
            {/* Actual Profile Photo */}
            <div className="profile-photo-placeholder" style={profilePhotoStyle}>
              <img src="/me.png" alt="Gavril" className="profile-img" />
            </div>
            
            {/* Floating Software Logos */}
            <img src="/figma.png" alt="Figma" className="software-logo figma-logo" />
            <img src="/ps.png" alt="Photoshop" className="software-logo ps-logo" />
            <img src="/canva.png" alt="Canva" className="software-logo canva-logo" />
            <img src="/capcut.png" alt="Capcut" className="software-logo capcut-logo" />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="about-me-right">
          {/* HELLO ! Section */}
          <div className="hello-header">
            <h1 className="hello-text">HELLO !</h1>
            <svg className="hello-underline" viewBox="0 0 400 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 18C100 2 300 2 398 18" stroke="var(--color-6)" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>

          {/* Bio Section */}
          <div className="bio-container">
            <div className="i-am-vertical">I AM</div>
            <p className="bio-text">
              <span className="bio-name">Gavril Muhammad Ghazanfar</span> a student at University Of Brawijaya with a strong passion for graphic design. Through hands-on experience, I have refined my skills in creating visually appealing posters and engaging social media feeds.
            </p>
          </div>

          <div className="horizontal-divider"></div>

          {/* Details Grid */}
          <div className="details-grid">
            {/* Row 1 */}
            <div className="details-row">
              <div className="details-col">
                <h3 className="details-heading">EXPERIENCE</h3>
                <ul className="details-list">
                  <li>
                    <span className="list-title">Lifeline ( 2022 - Present)</span>
                    <span className="list-subtitle">Owner Business</span>
                  </li>
                  <li>
                    <span className="list-title">Polresta Malang city ( 22 July 2024 - 22 October 2024)</span>
                    <span className="list-subtitle">TIK</span>
                  </li>
                </ul>
              </div>
              <div className="details-col">
                <h3 className="details-heading">EDUCATION</h3>
                <ul className="details-list">
                  <li>
                    <span className="list-title">University Brawijaya Malang ( 2025 - Present )</span>
                    <span className="list-subtitle">Faculty Of Computer science</span>
                  </li>
                  <li>
                    <span className="list-title">SMK Telkom Malang ( 2022 - 2025 )</span>
                    <span className="list-subtitle">Software Engineering</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Row 2 */}
            <div className="details-row">
              <div className="details-col">
                <h3 className="details-heading">SOFTWARE</h3>
                <p className="tags-text">Figma, Photoshop, Canva, Capcut</p>
              </div>
              <div className="details-col">
                <h3 className="details-heading">SKILLS</h3>
                <p className="tags-text">Graphic Design, Presentation Design, UI, Brand Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
