"use client";

import React from 'react';
import WhatsUpLeadsSection from "@/components/WhatsUpLeadsSection";

const WhatsUpLeadsPage = () => {
  return (
    <div className="pt-20"> {/* Add padding-top to account for fixed navbar */}
      <WhatsUpLeadsSection />
    </div>
  );
};

export default WhatsUpLeadsPage;