import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { WhatWeDo } from './components/WhatWeDo';
import { ForCreators } from './components/ForCreators';
import { ForBrands } from './components/ForBrands';
import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Hero />
        <WhatWeDo />
        <ForCreators />
        <ForBrands />
        <Services />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <Footer />
        <Chatbot />
      </div>
    </LanguageProvider>
  );
}
