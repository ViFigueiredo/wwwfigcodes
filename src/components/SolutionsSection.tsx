import React from 'react';
import { Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const solutions = [
  {
    title: 'WhatsUpLeads',
    description: 'Hub de provider e disparador de mensagens de WhatsApp',
    link: '/whatsupleads',
  },
  {
    title: 'Figchat',
    description: 'Sistema de chatbot multiusuário',
    link: '/figchat',
  },
  {
    title: 'Portal S4A',
    description: 'Sistema de gerenciamento empresarial',
    link: '/portal-s4a',
  },
];

const SolutionsSection = () => {
  return (
    <section id="solutions-section" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossas Soluções
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conheça os sistemas desenvolvidos para otimizar o seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Link to={solution.link} key={index} className="group h-full block">
              <Card className="h-full flex flex-col relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg border-gray-200 cursor-pointer bg-white">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {solution.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-gray-600 text-base">
                    {solution.description}
                  </CardDescription>
                </CardContent>
                
                {/* Overlay with Saber Mais button */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button className="font-semibold bg-white text-gray-900 hover:bg-gray-100">
                    <Eye className="mr-2 h-4 w-4" />
                    Saber Mais
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
