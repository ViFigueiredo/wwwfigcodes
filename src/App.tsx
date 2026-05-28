"use client";

import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Outlet } from 'react-router-dom';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import CookieConsent from './components/CookieConsent';
import { Toaster } from "@/components/ui/sonner";

// Home Page Sections
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ServicesSection from './components/ServicesSection';
import SolutionsSection from './components/SolutionsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CEOSection from './components/CEOSection';
import ContactForm from './components/ContactForm';

// Pages
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import FigchatPage from './pages/FigchatPage';
import PortalS4APage from './pages/PortalS4APage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import NotFound from './pages/NotFound';

// Layout for public pages that includes Navbar and Footer
const MainLayout = () => (
  <>
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
    <ScrollToTopButton />
  </>
);

// Home Page Component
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
      <SolutionsSection />
      <TestimonialsSection />
      <CEOSection />
      <ContactForm />
    </>
  );
};

function App() {
  return (
    <>
      <ScrollToTop />
      <CookieConsent />
      <Toaster
        richColors
        position="top-right"
        toastOptions={{
          classNames: {
            success: 'bg-blue-600 text-white border-blue-700',
          },
        }}
      />
      <Routes>
        {/* Public pages with Navbar and Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
          <Route path="/figchat" element={<FigchatPage />} />
          <Route path="/portal-s4a" element={<PortalS4APage />} />
          <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
        </Route>

        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;