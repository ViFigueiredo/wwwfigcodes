"use client";

import React from 'react';
import Layout from "@/components/Layout";
import WhatsUpLeadsSection from "@/components/WhatsUpLeadsSection";
import WhatsUpLeadsPricingSection from "@/components/WhatsUpLeadsPricingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection"; // Import WhyChooseUsSection

const WhatsUpLeadsPage = () => {
  return (
    <Layout>
      {/* Seção WhatsUpLeads - Introdução e Vídeo */}
      <WhatsUpLeadsSection />

      {/* Seção de Planos WhatsUpLeads */}
      <WhatsUpLeadsPricingSection />

      {/* Seção de Vantagens (Why Choose Us) - Added here */}
      <WhyChooseUsSection />
    </Layout>
  );
};

export default WhatsUpLeadsPage;