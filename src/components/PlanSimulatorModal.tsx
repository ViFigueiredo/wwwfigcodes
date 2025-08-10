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
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from 'lucide-react';

interface Service {
  title: string;
  modalContent: string;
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
  const [generatedMessage, setGeneratedMessage] = useState<string>("");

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

  const generateQuoteMessage = useCallback(() => {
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

    setGeneratedMessage(message);
  }, [selectedServices, whatsappConnections, numUsers]);

  const sendToWhatsApp = useCallback(() => {
    if (generatedMessage) {
      const encodedMessage = encodeURIComponent(generatedMessage);
      window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
    }
  }, [generatedMessage, phoneNumber]);

  return (
    <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Simulador de Plano Personalizado</DialogTitle>
        <DialogDescription>
          Selecione os serviços desejados e personalize seu plano.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label className="text-lg font-semibold">Serviços Disponíveis:</Label>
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
          <Label htmlFor="whatsapp-connections" className="text-lg font-semibold">
            Número de Conexões de WhatsApp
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
          <Label htmlFor="num-users" className="text-lg font-semibold">
            Número de Usuários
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

        <Button onClick={generateQuoteMessage} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white">
          Solicitar Orçamento
        </Button>

        {generatedMessage && (
          <div className="grid gap-2 mt-4">
            <Label htmlFor="generated-message" className="text-lg font-semibold">
              Mensagem Gerada
            </Label>
            <Textarea
              id="generated-message"
              value={generatedMessage}
              readOnly
              rows={8}
              className="resize-none"
            />
            <Button
              onClick={sendToWhatsApp}
              className="mt-2 bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2"
            >
              Enviar para WhatsApp <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </DialogContent>
  );
};

export default PlanSimulatorModal;