"use client";

import React, { useEffect } from 'react';
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CEOSection from "@/components/CEOSection";
import ContactForm from "@/components/ContactForm";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useLocation } from 'react-router-dom';
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ScrollToTopButton from "@/components/ScrollToTopButton"; // New import

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to section if hash is present in URL
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Scroll to top if no hash
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <HeroSection />

      <main className="container mx-auto px-4 py-16 space-y-20">
        {children} {/* Page-specific content will be rendered here */}

        {/* Common Sections */}
        {/* WhyChooseUsSection is now added per page as needed */}
        <CEOSection />
        <ContactForm />
      </main>

      <MadeWithDyad />
      <ScrollToTopButton /> {/* Added the scroll to top button here */}
    </div>
  );
};

export default Layout;