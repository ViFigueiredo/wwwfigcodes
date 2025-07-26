"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from 'lucide-react';

interface FeatureProps {
  text: string;
}

const Feature: React.FC<FeatureProps> = ({ text }) => (
  <li className="flex items-center text-gray-700 mb-2">
    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
    <span>{text}</span>
  </li>
);

interface PlanCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ title, price, description, features, buttonText, isPopular = false }) => (
  <Card className={`flex flex-col justify-between p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl ${isPopular ? 'border-2 border-blue-500' : 'border border-gray-200'}`}>
    <CardHeader className="pb-4">
      <CardTitle className="text-3xl font-bold text-blue-700 mb-2">{title}</CardTitle>
      <CardDescription className="text-gray-600 text-lg">{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow">
      <div className="text-5xl font-extrabold text-gray-900 mb-6">{price}</div>
      <ul className="text-left space-y-3">
        {features.map((feature, index) => (
          <Feature key={index} text={feature} />
        ))}
      </ul>
    </CardContent>
    <CardFooter className="pt-6">
      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg rounded-md transition-colors duration-300">
        {buttonText}
      </Button>
    </CardFooter>
  </Card>
);

const PricingSection: React.FC = () => {
  const plans = [
    {
      title: "Plano Básico",
      price: "R$ 99/mês",
      description: "Ideal para pequenos negócios e startups.",
      features: [
        "Suporte básico",
        "Relatórios mensais",
        "Integração com 1 plataforma",
        "Até 100 leads/mês",
      ],
      buttonText: "Começar Agora",
    },
    {
      title: "Plano Pro",
      price: "R$ 299/mês",
      description: "Para empresas em crescimento que precisam de mais.",
      features: [
        "Suporte prioritário",
        "Relatórios detalhados",
        "Integração com 3 plataformas",
        "Até 1.000 leads/mês",
        "Consultoria estratégica",
      ],
      buttonText: "Escolher Plano Pro",
      isPopular: true,
    },
    {
      title: "Plano Premium",
      price: "R$ 599/mês",
      description: "Solução completa para grandes empresas.",
      features: [
        "Suporte 24/7",
        "Relatórios personalizados",
        "Integração ilimitada",
        "Leads ilimitados",
        "Gerente de conta dedicado",
        "Treinamento exclusivo",
      ],
      buttonText: "Contratar Premium",
    },
  ];

  return (
    <section id="pricing-section" className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Nossos Planos</h2>
      <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
        Escolha o plano perfeito para impulsionar o seu negócio com a Figcodes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <PlanCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};

export default PricingSection;