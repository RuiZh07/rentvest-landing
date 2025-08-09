import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import LandingIntro from '../components/LandingIntro/LandingIntro';
import FeaturedProperties from '../components/FeaturedProperties/FeaturedProperties';
import Footer from '../components/Footer/Footer';
import AIAssistantButton from '../components/AIAssistantButton/AIAssistantButton';

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <LandingIntro />
      <FeaturedProperties />
      <Footer />
      <AIAssistantButton />
    </div>
  );
}

export default LandingPage;
