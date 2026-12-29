import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Clock3, Mail, MessageCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { sendContactMessage, fetchPublicConfig, ApiError, type TurnstileMode } from "@/integrations/api";
import TurnstileWidget from "@/components/TurnstileWidget";
import { showSuccess, showError } from "@/utils/toast";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/site";
import { getReferral } from "@/lib/referral";

const formSchema = z.object({
  name: z.string().min(2, { message: "Por favor, insira seu nome completo." }),
  email: z.string().email({ message: "Por favor, insira um email válido." }),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
  personType: z.enum(["pf", "pj"], { message: "Por favor, selecione o tipo de pessoa." }),
});

const toContactMessage = (values: Partial<z.infer<typeof formSchema>>) => {
  const { name, email, message, personType } = values;
  if (!name || !email || !message || (personType !== "pf" && personType !== "pj")) {
    return null;
  }
  return { name, email, message, personType, website: "" };
};

const fieldClass =
  "h-11 rounded border-line bg-white px-3 text-[15px] focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-0";

const ContactForm: React.FC = () => {
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const [turnstileMode, setTurnstileMode] = useState<TurnstileMode | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [widgetNonce, setWidgetNonce] = useState(0);

  const handleToken = useCallback((token: string | null) => setTurnstileToken(token), []);

  useEffect(() => {
    let active = true;

    fetchPublicConfig()
      .then((config) => {
        if (!active) return;
        setSiteKey(config.turnstileSiteKey);
        setTurnstileMode(config.turnstileMode);
      })
      .catch(() => {
        if (active) setSiteKey(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      personType: "pj",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const payload = toContactMessage(values);
      if (!payload) return;

      if (siteKey && !turnstileToken) {
        showError(
          turnstileMode === "invisible"
            ? "Verificação de segurança em andamento. Tente enviar novamente em instantes."
            : "Conclua a verificação anti-bot antes de enviar.",
        );
        return;
      }

      await sendContactMessage({
        ...payload,
        ...(getReferral() ? { referral: getReferral() as string } : {}),
        ...(turnstileToken ? { turnstileToken } : {}),
      });

      showSuccess("Mensagem enviada. A gente responde em até 1 dia útil.");
      form.reset();
      setWidgetNonce((value) => value + 1);
    } catch (error) {
      console.error(
        "Erro ao enviar mensagem:",
        error instanceof ApiError ? error.code : "unknown",
      );
      showError(
        `Erro ao enviar mensagem: ${
          error instanceof Error ? error.message : "tente novamente mais tarde."
        }`,
      );
      setWidgetNonce((value) => value + 1);
    }
  };

  return (
    <section id="contato" className="bg-white py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="kicker reveal">Contato</p>
          <h2 className="reveal mt-4 max-w-[16ch] font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl">
            Conte o que trava hoje.
          </h2>
          <p className="reveal mt-4 max-w-[40ch] leading-relaxed text-ink/65">
            Descreva o processo em duas linhas. Se der para resolver com automação, você recebe o
            caminho e o custo. Se não der, também falamos.
          </p>

          <div className="reveal mt-8 space-y-5 border-t border-line pt-6 text-[15px]">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-ink/75 hover:text-signal"
            >
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span>
                <span className="block font-semibold text-ink">WhatsApp</span>
                (81) 98218-0172 — resposta mais rápida
              </span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-start gap-3 text-ink/75 hover:text-signal"
            >
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span>
                <span className="block font-semibold text-ink">E-mail</span>
                {CONTACT_EMAIL}
              </span>
            </a>
            <div className="flex items-start gap-3 text-ink/75">
              <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
              <span>
                <span className="block font-semibold text-ink">Atendimento</span>
                Segunda a sexta, 9h às 18h · Sábado, 8h às 12h
              </span>
            </div>
          </div>
        </div>

        <div className="reveal md:col-span-7">
          <div className="rounded-lg border border-line bg-paper p-6 shadow-[0_18px_50px_-36px_rgba(6,13,24,.45)] sm:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="personType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                        Você é
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          aria-label="Tipo de pessoa"
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-2 gap-2 pt-1"
                        >
                          {[
                            { value: "pj", label: "Pessoa jurídica" },
                            { value: "pf", label: "Pessoa física" },
                          ].map((option) => (
                            <div
                              key={option.value}
                              className="flex items-center gap-2 rounded border border-line bg-white px-3 py-2.5"
                            >
                              <RadioGroupItem value={option.value} id={`person-${option.value}`} />
                              <Label htmlFor={`person-${option.value}`} className="cursor-pointer text-sm">
                                {option.label}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                          Nome
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            autoComplete="name"
                            placeholder="Seu nome"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                          E-mail
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            autoComplete="email"
                            placeholder="voce@empresa.com.br"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                        O que você precisa
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ex.: recebo pedido no WhatsApp e passo para uma planilha. Quero automatizar isso."
                          rows={5}
                          className="rounded border-line bg-white px-3 py-2.5 text-[15px] focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-0"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {siteKey && (
                  <TurnstileWidget
                    siteKey={siteKey}
                    mode={turnstileMode}
                    nonce={widgetNonce}
                    onToken={handleToken}
                  />
                )}

                <Button type="submit" className="btn-primary h-auto w-full text-base">
                  Enviar mensagem
                </Button>
                <p className="text-center text-[12px] text-ink/55">
                  Seus dados são usados só para responder este contato.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
