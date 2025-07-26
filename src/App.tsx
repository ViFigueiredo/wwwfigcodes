"use client";

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import WhatsUpLeadsPage from './pages/WhatsUpLeadsPage';
import TermsOfUsePage from './pages/TermsOfUsePage'; // New import
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'; // New import

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
        <Route path="/termos-de-uso" element={<TermsOfUsePage />} /> {/* New route */}
        <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} /> {/* New route */}
      </Routes>
    </Router>
  );
}

export default App;