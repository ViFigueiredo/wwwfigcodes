"use client";

import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Outlet } from 'react-router-dom';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import { Toaster } from "@/components/ui/sonner";

// Home Page Sections
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CEOSection from './components/CEOSection';
import ContactForm from './components/ContactForm';

// Pages
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminClientsPage from './pages/AdminClientsPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminBillingPage from './pages/AdminBillingPage';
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
          <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
        </Route>

        {/* Standalone pages (Login, Admin) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/admin" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/clients" element={<AdminClientsPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/billing" element={<AdminBillingPage />} />

        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;