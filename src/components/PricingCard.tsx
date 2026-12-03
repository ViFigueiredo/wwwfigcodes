import { Check } from "lucide-react";
import { whatsappLink } from "@/lib/site";

interface PricingCardProps {
  planName: string;
  price: string;
  note?: string;
  features: string[];
  isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({
  planName,
  price,
  note,
  features,
  isPopular = false,
}) => {
  const message = `Olá! Tenho interesse no plano "${planName}" do WhatsUpLeads (${price}).`;

  return (
    <div
      className={`flex h-full flex-col rounded-lg border bg-white p-6 ${
        isPopular ? "border-signal shadow-[0_18px_50px_-30px_rgba(10,125,87,.55)]" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-ink">{planName}</h3>
        {isPopular && (
          <span className="rounded-sm bg-signal-soft px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-signal">
            Mais escolhido
          </span>
        )}
      </div>

      <p className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-ink">{price}</p>
      {note && <p className="mt-1 text-[13px] text-ink/50">{note}</p>}

      <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-5 text-[15px] text-ink/70">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
            {feature}
          </li>
        ))}
      </ul>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-7 ${isPopular ? "btn-primary" : "btn-outline"}`}
      >
        Escolher plano
      </a>
    </div>
  );
};

export default PricingCard;
