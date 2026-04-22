import React from 'react';
import IntroSplash from './IntroSplash';
import AboutMeSection from './AboutMeSection';

export default function HomePage() {
  return (
    <div className="home-page-wrapper">
      <IntroSplash />
      <AboutMeSection />
    </div>
  );
}
