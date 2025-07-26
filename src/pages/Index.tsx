"use client";

import React from 'react';
import Layout from "@/components/Layout";
import PricingSection from "@/components/PricingSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import { Button } from "@/components/ui/button"; // Import Button
import { Link } from 'react-router-dom'; // Import Link

const Index: React.FC = () => {
  return (
    <Layout>
      {/* Seção de Planos */}
      <PricingSection />

      {/* Seção de Planos Personalizados */}
      <section className="container mx-auto px-4 py-8 text-center">
        <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
          Precisa de algo mais específico? </p>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
          Oferecemos planos personalizados para atender às necessidades exclusivas do seu negócio.
        </p>
        <Link to="/#contact-form"> {/* Link to the contact form section */}
          <Button className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-md shadow-lg transition-colors">
            Fale Conosco sobre Planos Personalizados
          </Button>
        </Link>
      </section>

      {/* Seção Por Que Contratar a Figcodes */}
      <WhyChooseUsSection />
    </Layout>
  );
};

export default Index;