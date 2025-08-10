import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { supabase } from './integrations/supabase/client';
import { Toaster } from "@/components/ui/sonner";
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CallToAction from './components/CallToAction';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Header from './components/Header';
import CEOSection from './components/CEOSection';
import { ContactForm } from './components/ContactForm'; // Corrigido para importação nomeada
import Footer from './components/Footer';
import AboutUsSection from './components/AboutUsSection';
import ServicesSection from './components/ServicesSection';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import NotFound from './pages/NotFound'; // Import NotFound component

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header isLoggedIn={isLoggedIn} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection />
                <FeaturesSection />
                <CEOSection />
                <ServicesSection />
                <TestimonialsSection />
                <CallToAction />
                <FAQSection />
                <ContactSection />
              </>
            } />
            <Route path="/about" element={<AboutUsSection />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<NotFound />} /> {/* Catch-all route for 404 */}
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;