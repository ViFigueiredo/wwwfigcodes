"use client";

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import LoginPage from './pages/LoginPage'; // New import
import { SessionContextProvider } from './components/SessionContextProvider'; // New import
import NotFound from './pages/NotFound'; // Import NotFound page

function App() {
  return (
    <Router>
      <SessionContextProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
          <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
          <Route path="/login" element={<LoginPage />} /> {/* New route for login */}
          <Route path="*" element={<NotFound />} /> {/* Catch-all for 404 */}
        </Routes>
      </SessionContextProvider>
    </Router>
  );
}

export default App;