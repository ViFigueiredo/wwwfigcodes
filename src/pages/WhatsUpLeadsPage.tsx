"use client";

import React from 'react';
import Layout from "@/components/Layout";
import WhatsUpLeadsSection from "@/components/WhatsUpLeadsSection";
import WhatsUpLeadsPricingSection from "@/components/WhatsUpLeadsPricingSection"; // New import
import WhyChooseUsSection from "@/components/WhyChooseUsSection"; // Import WhyChooseUsSection

const WhatsUpLeadsPage = () => {
  return (
    <Layout>
      {/* Seção WhatsUpLeads - Introdução e Vídeo */}
      <WhatsUpLeadsSection />

      {/* Seção de Vantagens (Why Choose Us) */}
      <WhyChooseUsSection />

      {/* Seção de Planos WhatsUpLeads */}
      <WhatsUpLeadsPricingSection />
    </Layout>
  );
};

export default WhatsUpLeadsPage;