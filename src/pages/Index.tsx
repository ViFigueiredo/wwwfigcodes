"use client";

import React from 'react';
import Layout from "@/components/Layout";
import PricingSection from "@/components/PricingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection"; // Import WhyChooseUsSection

const Index = () => {
  return (
    <Layout>
      <WhyChooseUsSection /> {/* Added WhyChooseUsSection here */}
      <PricingSection />
    </Layout>
  );
};

export default Index;