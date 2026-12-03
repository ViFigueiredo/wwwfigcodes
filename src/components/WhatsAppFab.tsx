import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const WhatsAppFab = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar com a Figcodes no WhatsApp"
    className="fab pop-in fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-signal text-white shadow-[0_10px_30px_-10px_rgba(10,125,87,.8)] hover:bg-signal-dark"
  >
    <MessageCircle className="h-6 w-6" aria-hidden />
  </a>
);

export default WhatsAppFab;
