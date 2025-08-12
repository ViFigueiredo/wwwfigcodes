import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CEOSection = () => {
  return (
    <section id="ceo-section" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <div className="flex-shrink-0">
            <img 
              src="/ceo_photo.jpeg" 
              alt="Vinicius Figueiredo, CEO da Figcodes" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg border-4 border-blue-500"
            />
          </div>
          <Card className="flex-grow text-left p-6 shadow-lg w-full max-w-2xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl md:text-3xl font-bold text-blue-600">Vinicius Figueiredo</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base text-justify md:text-lg text-gray-700 mb-4">
                "Na Figcodes, nossa missão é transformar ideias em realidade digital. Combinamos paixão por tecnologia com um compromisso inabalável com o sucesso de nossos clientes. Cada projeto é uma oportunidade de inovar e entregar soluções que não apenas atendem, mas superam as expectativas."
              </p>
              <p className="text-base text-gray-600 font-medium">
                - CEO & Fundador, Figcodes
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CEOSection;