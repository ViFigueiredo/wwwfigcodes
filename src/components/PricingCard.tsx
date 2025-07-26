"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from 'lucide-react';

interface PricingCardProps {
  planName: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ planName, price, features, isPopular = false }) => {
  // Substitua '5511999999999' pelo seu número de WhatsApp, incluindo o código do país e DDD.
  const phoneNumber = "5511999999999"; 
  const message = encodeURIComponent(`Olá! Tenho interesse no plano "${planName}" que custa ${price}. Gostaria de mais informações.`);

  return (
    <Card className={`flex flex-col justify-between p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 ${isPopular ? 'border-2 border-blue-600' : ''} h-full`}>
      <CardHeader className="text-center pb-4">
        {isPopular && (
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            Popular
          </div>
        )}
        <CardTitle className="text-3xl font-bold text-blue-600">{planName}</CardTitle>
        <CardDescription className="text-gray-700 text-4xl font-extrabold mt-2">{price}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3 text-gray-700">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-lg">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="pt-6">
        <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6 rounded-md transition-colors duration-300">
          <a href={`https://wa.me/${phoneNumber}?text=${message}`} target="_blank" rel="noopener noreferrer">
            Escolher Plano
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PricingCard;