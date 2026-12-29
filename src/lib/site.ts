import { getReferral } from "@/lib/referral";

export const WHATSAPP_NUMBER = "558182180172";
export const CONTACT_EMAIL = "contato@figcodes.tech";

export const whatsappLink = (
  message = "Olá! Vim pelo site da Figcodes e quero entender o que dá para automatizar na minha empresa.",
) => {
  const ref = getReferral();
  const text = ref ? `${message} (Indicado por: ${ref})` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const clientLogos = [
  { name: "Salgaderia da Villa", src: "/clientes/salgaderiadavila.jpg" },
  { name: "Avantti Consultoria", src: "/clientes/avantticonsultoria-logo.png" },
  { name: "Selfit Academias", src: "/clientes/selfit.jpeg" },
  { name: "Origo Energia", src: "/clientes/origo-logo.png" },
  { name: "ABA Global School", src: "/clientes/abaschool-logo.png" },
];
