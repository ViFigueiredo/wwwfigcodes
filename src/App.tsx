"use client";

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import LoginPage from './pages/LoginPage';
import { SessionContextProvider } from './components/SessionContextProvider';
import NotFound from './pages/NotFound';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminClientsPage from './pages/AdminClientsPage';
import AdminBillingPage from './pages/AdminBillingPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminUsersPage from './pages/AdminUsersPage'; // New import

function App() {
  return (
    <Router>
      <SessionContextProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
          <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login/admin" element={<AdminLoginPage />} />
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/clients" element={<AdminClientsPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} /> {/* New admin users route */}
          <Route path="/admin/billing" element={<AdminBillingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SessionContextProvider>
    </Router>
  );
}

export default App;