import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Cog,
  Globe,
  MessageSquareMore,
  MessageSquareText,
  Send,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import PlanSimulatorModal from "./PlanSimulatorModal";
import { WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";

export type ServiceItem = {
  title: string;
  icon: LucideIcon;
  description: string;
  result: string;
  isLink?: boolean;
};

export const servicesData: ServiceItem[] = [
  {
    title: "Chatbot com IA",
    icon: MessageSquareText,
    description: "Atende, tira dúvida e qualifica lead no WhatsApp sem depender de plantão.",
    result: "Resposta em segundos, 24 horas por dia",
  },
  {
    title: "Sistema de multiatendimento",
    icon: MessageSquareMore,
    description: "Vários atendentes no mesmo número, com fila, etiqueta e histórico do cliente.",
    result: "Nenhuma conversa fica sem dono",
  },
  {
    title: "Automação de processos",
    icon: Cog,
    description: "Leitura, escrita e integração entre sistemas que hoje só funcionam na mão.",
    result: "Horas de digitação viram segundos de execução",
  },
  {
    title: "Inteligência artificial",
    icon: Brain,
    description: "Modelos aplicados a triagem, classificação, resumo e decisão operacional.",
    result: "Sua equipe decide com o dado já tratado",
  },
  {
    title: "Sites e landing pages",
    icon: Globe,
    description: "Página de venda construída para converter, integrada ao atendimento.",
    result: "Visita vira conversa, não só número no relatório",
  },
  {
    title: "Disparo de WhatsApp",
    icon: Send,
    description: "Campanhas segmentadas com controle de entrega, opt-out e relatório.",
    result: "Volume com rastreabilidade e sem bloqueio",
    isLink: true,
  },
  {
    title: "Robôs personalizados",
    icon: Bot,
    description: "O processo específico da sua empresa, que nenhum SaaS de prateleira atende.",
    result: "Feito para o seu fluxo, não o contrário",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="bg-white py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="kicker reveal">O que fazemos</p>
            <h2 className="reveal mt-4 max-w-[22ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
              Sete formas de tirar trabalho manual da sua operação.
            </h2>
          </div>
          <p className="reveal max-w-[42ch] text-ink/65 md:col-span-5 md:justify-self-end">
            Começa pelo processo que mais custa hoje. Sem trocar tudo de uma vez, sem projeto de
            seis meses para provar valor.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
          {servicesData.map((service, index) => {
            const content = (
              <>
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line bg-paper text-signal transition-colors group-hover:border-signal/40 group-hover:bg-signal-soft">
                  <service.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                      {service.title}
                    </span>
                    {service.isLink && (
                      <ArrowUpRight className="h-4 w-4 text-signal" aria-hidden />
                    )}
                  </span>
                  <span className="mt-1 block max-w-[46ch] text-[15px] leading-relaxed text-ink/60">
                    {service.description}
                  </span>
                  <span className="mt-2 block text-[13px] font-semibold uppercase tracking-[0.06em] text-signal">
                    {service.result}
                  </span>
                </span>
              </>
            );

            return (
              <li
                key={service.title}
                className="reveal border-t border-line"
                style={{ "--d": `${index * 60}ms` } as React.CSSProperties}
              >
                {service.isLink ? (
                  <Link
                    to="/whatsupleads"
                    className="group flex gap-4 py-6 transition-colors hover:bg-paper/70"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="group flex gap-4 py-6">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-16 grid items-center gap-8 rounded-lg bg-ink p-8 text-white md:grid-cols-12 md:p-12">
          <div className="md:col-span-7">
            <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Não sabe qual serviço resolve?
            </h3>
            <p className="mt-2 max-w-[46ch] text-white/65">
              Marque o que sua operação precisa e o orçamento chega montado no seu WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
            <Dialog>
              <DialogTrigger asChild>
                <button type="button" className="btn-primary">
                  Montar orçamento
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </DialogTrigger>
              <PlanSimulatorModal services={servicesData} phoneNumber={WHATSAPP_NUMBER} />
            </Dialog>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light"
            >
              Falar com alguém
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
