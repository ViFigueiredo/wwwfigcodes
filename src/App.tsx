"use client";

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ServicesSection from './components/ServicesSection'; // Updated import
import TestimonialsSection from './components/TestimonialsSection';
import CeoSection from './components/CeoSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import ScrollToTop from './components/ScrollToTop';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <HeroSection />
      <WhyChooseUsSection />
      <ServicesSection /> {/* Updated component name */}
      <TestimonialsSection />
      <CeoSection />
      <ContactForm />
    </>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;