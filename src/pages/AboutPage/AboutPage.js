import React from 'react';

export default function AboutPage() {
  return (
    <section className="about-section">
      <div className="about-left">
        <div className="profile-photo-wrapper">
          {/* Add your profile image source below */}
          <img src="/path/to/your/photo.jpg" className="profile-photo" alt="Profile" />
          
          {/* Placeholders for floating logos based on App.css classes */}
          <div className="floating-logo figma-logo" style={{ background: '#eee', borderRadius: '16px' }}></div>
          <div className="floating-logo ps-logo" style={{ background: '#eee', borderRadius: '16px' }}></div>
          <div className="floating-logo canva-logo" style={{ background: '#eee', borderRadius: '16px' }}></div>
          <div className="floating-logo capcut-logo" style={{ background: '#eee', borderRadius: '16px' }}></div>
        </div>
      </div>

      <div className="about-right">
        <div className="hello-heading-wrapper">
          <h1 className="hello-heading">Hello !</h1>
        </div>

        <div className="bio-wrapper">
          <span className="i-am-label">I AM</span>
          <p className="bio-text">
            <strong>[Your Name]</strong>, [Your professional bio goes here. Describe who you are, what you specialize in, and what drives you.]
          </p>
        </div>

        <div className="about-divider"></div>

        <div className="about-details">
          <div className="details-row">
            <div className="detail-col experience-col">
              <h2 className="detail-heading">Work Experience</h2>
              <ul className="detail-list">
                <li className="detail-item">
                  <div className="detail-dot"></div>
                  <div className="detail-entry">
                    <span className="entry-title">[Position Title] - [Company Name]</span>
                    <span className="entry-subtitle">[Jan 20XX - Present]</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="detail-col education-col">
              <h2 className="detail-heading">Education</h2>
              <ul className="detail-list">
                <li className="detail-item">
                  <div className="detail-dot"></div>
                  <div className="detail-entry">
                    <span className="entry-title">[Degree/Major] - [University Name]</span>
                    <span className="entry-subtitle">[20XX - 20XX]</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="details-row">
            <div className="detail-col software-col">
              <h2 className="detail-heading">Software</h2>
              <p className="tools-text">[List your software tools here: e.g., Figma, Photoshop, VS Code]</p>
            </div>
            
            <div className="detail-col skills-col">
              <h2 className="detail-heading">Skills</h2>
              <p className="tools-text">[List your core skills here: e.g., UI/UX Design, Web Development]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
