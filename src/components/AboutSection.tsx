import { Users, Target, Code } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about-section" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Sobre a Figcodes</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-12">
          Somos uma equipe apaixonada por tecnologia, dedicada a criar soluções digitais que resolvem problemas reais e impulsionam o sucesso dos nossos clientes.
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-blue-100 rounded-full mb-4">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Nossa Missão</h3>
            <p className="text-gray-600">
              Desenvolver soluções tecnológicas inovadoras e personalizadas que agreguem valor, otimizem processos e gerem resultados concretos para nossos parceiros.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-purple-100 rounded-full mb-4">
              <Target className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Nossa Visão</h3>
            <p className="text-gray-600">
              Ser referência em desenvolvimento de software, reconhecida pela excelência técnica, compromisso com o cliente e por transformar ideias em realidade digital.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-green-100 rounded-full mb-4">
              <Code className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Nossos Valores</h3>
            <p className="text-gray-600">
              Inovação, Qualidade, Transparência, Parceria e Comprometimento são os pilares que guiam cada linha de código que escrevemos e cada projeto que entregamos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;