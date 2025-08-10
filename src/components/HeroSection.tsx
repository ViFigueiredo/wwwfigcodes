import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link as ScrollLink } from 'react-scroll';

const HeroSection = () => {
  return (
    <section id="hero-section" className="relative w-full min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-blue-700 to-purple-700 text-white p-4 pt-20 md:pt-0 overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute top-0 right-0 h-full w-full md:w-1/2 bg-[url('/bg.png')] bg-cover bg-center opacity-20 pointer-events-none"
      ></div>
      
      <div className="relative container mx-auto flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl z-10">
        <div className="md:w-1/2 text-left space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight animate-fade-in-up">
            Transformando Ideias em Soluções Digitais Inovadoras
          </h1>
          <p className="text-lg md:text-xl text-gray-200 animate-fade-in-up animation-delay-300">
            Na Figcodes, criamos softwares, automações e websites que impulsionam o seu negócio. Tecnologia de ponta para resultados extraordinários.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
            <ScrollLink to="services-section" spy={true} smooth={true} offset={-80} duration={500}>
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
                Nossos Serviços
              </Button>
            </ScrollLink>
            <ScrollLink to="contact-form" spy={true} smooth={true} offset={-80} duration={500}>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-700 transition-all duration-300 transform hover:scale-105">
                Fale Conosco <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </ScrollLink>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center items-center animate-fade-in-up animation-delay-900">
          <img 
            src="/hero-image.svg" 
            alt="Ilustração de tecnologia e desenvolvimento" 
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;