"use client";

import React, { useState, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// Removed Textarea import as it's no longer needed
import { ArrowRight } from 'lucide-react';

interface Service {
  title: string;
}

interface PlanSimulatorModalProps {
  services: Service[];
  phoneNumber: string;
}

const serviceCodes: { [key: string]: string } = {
  "Chatbot": "1",
  "Sistema de Multiatendimento": "2",
  "Automação de Processos": "3",
  "Inteligência Artificial": "4",
  "Sites e Landing Pages": "5",
  "Disparo de WhatsApp": "6",
  "Robôs Personalizados": "7",
};

const PlanSimulatorModal: React.FC<PlanSimulatorModalProps> = ({ services, phoneNumber }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [whatsappConnections, setWhatsappConnections] = useState<number>(1);
  const [numUsers, setNumUsers] = useState<number>(1);
  // Removed generatedMessage state as it's no longer needed for display

  const handleServiceChange = useCallback((serviceTitle: string, checked: boolean) => {
    setSelectedServices(prev =>
      checked ? [...prev, serviceTitle] : prev.filter(s => s !== serviceTitle)
    );
  }, []);

  const handleConnectionsChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setWhatsappConnections(isNaN(value) || value < 1 ? 1 : value);
  }, []);

  const handleUsersChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setNumUsers(isNaN(value) || value < 1 ? 1 : value);
  }, []);

  const sendToWhatsApp = useCallback((message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  }, [phoneNumber]);

  const generateAndSendQuoteMessage = useCallback(() => {
    let code = "#";
    selectedServices.sort((a, b) => {
      const codeA = serviceCodes[a] || "";
      const codeB = serviceCodes[b] || "";
      return codeA.localeCompare(codeB);
    }).forEach(service => {
      code += serviceCodes[service] || "";
    });
    code += `W${whatsappConnections}`;
    code += `U${numUsers}`;

    let message = `Olá! Gostaria de simular um orçamento para os serviços da Figcodes com a seguinte composição:\n\n`;

    if (selectedServices.length > 0) {
      message += "Serviços Selecionados:\n";
      selectedServices.forEach(service => {
        message += `- ${service}\n`;
      });
      message += "\n";
    } else {
      message += "Nenhum serviço específico selecionado. Por favor, descreva suas necessidades.\n\n";
    }

    message += `Conexões de WhatsApp: ${whatsappConnections}\n`;
    message += `Número de Usuários: ${numUsers}\n\n`;
    message += `Aguardando seu contato para mais detalhes. Código: ${code}`;

    sendToWhatsApp(message);
  }, [selectedServices, whatsappConnections, numUsers, sendToWhatsApp]);

  return (
    <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="font-display text-xl font-bold tracking-[-0.02em]">Montar orçamento</DialogTitle>
        <DialogDescription>
          Marque os serviços, informe as conexões e o usuários. O orçamento abre no WhatsApp já preenchido.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label className="text-sm font-semibold text-ink/60">Serviços</Label>
          {services.map((service) => (
            <div key={service.title} className="flex items-center space-x-2">
              <Checkbox
                id={service.title}
                checked={selectedServices.includes(service.title)}
                onCheckedChange={(checked) => handleServiceChange(service.title, checked as boolean)}
              />
              <Label htmlFor={service.title} className="text-base cursor-pointer">
                {service.title}
              </Label>
            </div>
          ))}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="whatsapp-connections" className="text-sm font-semibold text-ink/60">
            Conexões de WhatsApp
          </Label>
          <Input
            id="whatsapp-connections"
            type="number"
            min="1"
            value={whatsappConnections}
            onChange={handleConnectionsChange}
            className="col-span-3"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="num-users" className="text-sm font-semibold text-ink/60">
            Usuários
          </Label>
          <Input
            id="num-users"
            type="number"
            min="1"
            value={numUsers}
            onChange={handleUsersChange}
            className="col-span-3"
          />
        </div>

        <Button onClick={generateAndSendQuoteMessage} className="btn-primary mt-4 h-11 w-full text-base">
          Solicitar Orçamento
        </Button>
      </div>
    </DialogContent>
  );
};

export default PlanSimulatorModal;