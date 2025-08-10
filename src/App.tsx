"use client";

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CEOSection from './components/CEOSection'; // Corrigido o casing aqui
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
      <ServicesSection />
      <TestimonialsSection />
      <CEOSection /> {/* Usando o nome corrigido */}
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