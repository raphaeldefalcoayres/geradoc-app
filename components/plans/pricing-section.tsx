"use client";

import { cn } from "@/lib/utils/cn";
import { Check, Crown } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Billing = "monthly" | "yearly";

type Plan = {
  id: "free" | "starter" | "business";
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: Array<{ label: string; included: boolean }>;
};

function formatBRL(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

function BillingToggle({
  value,
  onChange,
}: {
  value: Billing;
  onChange: (next: Billing) => void;
}) {
  const isMonthly = value === "monthly";
  const isYearly = !isMonthly;

  return (
    <div className="flex items-center justify-center gap-4">
      <span
        className={cn(
          "font-body text-sm font-semibold transition-colors",
          isMonthly ? "text-text-primary" : "text-text-muted",
        )}
      >
        Mensal
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={isYearly}
        onClick={() => onChange(isMonthly ? "yearly" : "monthly")}
        className={cn(
          "relative h-7 w-12 rounded-full border transition-colors",
          isYearly ? "bg-accent border-accent" : "bg-surface-2 border-border",
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
            isYearly ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>

      <span
        className={cn(
          "font-body text-sm font-semibold transition-colors",
          isYearly ? "text-text-primary" : "text-text-muted",
        )}
      >
        Anualmente
      </span>
    </div>
  );
}

function PlanCard({
  plan,
  billing,
}: {
  plan: Plan;
  billing: Billing;
}) {
  const price = billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
  const periodLabel = "/mês";

  return (
    <div
      className={cn(
        "relative rounded-3xl border bg-white shadow-sm px-7 py-8 flex flex-col min-h-[520px]",
        plan.highlighted
          ? "border-emerald-200 ring-1 ring-emerald-200"
          : "border-border",
      )}
    >
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="rounded-full bg-emerald-600 text-white px-4 py-1.5 text-xs font-semibold font-body shadow-sm flex items-center gap-2">
            <Crown className="w-3.5 h-3.5" strokeWidth={1.75} />
            Mais populares
          </div>
        </div>
      )}

      <div className="flex flex-col items-center text-center gap-3">
        <h3 className="font-display text-sm tracking-[0.18em] font-extrabold text-text-primary">
          {plan.name.toUpperCase()}
        </h3>
        <p className="font-body text-sm text-text-muted leading-relaxed max-w-[26ch]">
          {plan.description}
        </p>

        <div className="pt-2 flex items-end gap-2">
          <span className="font-display text-4xl font-extrabold text-text-primary tracking-tight">
            {formatBRL(price)}
          </span>
          <span className="font-body text-sm font-semibold text-text-muted pb-1">
            {periodLabel}
          </span>
        </div>

        <Link
          href={plan.ctaHref}
          className={cn(
            "mt-3 w-full rounded-btn px-4 py-3 text-sm font-semibold font-body transition-all duration-180",
            plan.highlighted
              ? "bg-linear-to-b from-primary to-black text-white shadow-btn hover:-translate-y-px hover:shadow-btn-hover"
              : "border border-emerald-300 text-emerald-700 hover:bg-emerald-50",
          )}
        >
          {plan.ctaLabel}
        </Link>

        <p className="font-body text-xs text-text-muted mt-1">
          Não é necessário cartão de crédito.
        </p>
      </div>

      <div className="mt-7 pt-7 border-t border-border flex-1">
        <ul className="flex flex-col gap-3">
          {plan.features.map((f) => (
            <li
              key={f.label}
              className={cn(
                "flex items-start gap-3 font-body text-sm",
                f.included ? "text-text-secondary" : "text-text-muted/60",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0",
                  f.included ? "bg-emerald-50" : "bg-surface-2",
                )}
              >
                <Check
                  className={cn(
                    "h-3.5 w-3.5",
                    f.included ? "text-emerald-600" : "text-text-muted/40",
                  )}
                  strokeWidth={2.25}
                />
              </span>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");

  const plans = useMemo<Plan[]>(
    () => [
      {
        id: "free",
        name: "Livre",
        description:
          "Vamos explorar o mundo da automação de documentos, começando sem custo algum!",
        monthlyPrice: 0,
        yearlyPrice: 0,
        ctaLabel: "Cadastre-se gratuitamente",
        ctaHref: "/register",
        features: [
          { label: "1 Criação de Modelo", included: true },
          { label: "50 Gerações de Documentos", included: true },
          { label: "1 Modelo Personalizado", included: true },
          { label: "Suporte prioritário padrão", included: true },
          { label: "Assinaturas eletrônicas", included: false },
          { label: "Identidade Visual Personalizada", included: false },
          { label: "Recursos avançados Plus", included: false },
        ],
      },
      {
        id: "starter",
        name: "Iniciante",
        description: "O essencial para oferecer o melhor trabalho aos seus clientes.",
        monthlyPrice: 99,
        yearlyPrice: 79,
        ctaLabel: "Comece seu teste gratuito",
        ctaHref: "/register",
        highlighted: true,
        features: [
          { label: "10 Criações de Modelos", included: true },
          { label: "1000 Gerações de Documentos", included: true },
          { label: "20 modelos personalizados", included: true },
          { label: "Suporte prioritário padrão", included: true },
          { label: "Assinaturas eletrônicas", included: true },
          { label: "Identidade Visual Personalizada", included: true },
          { label: "Recursos avançados Plus", included: false },
        ],
      },
      {
        id: "business",
        name: "Negócios",
        description: "Um plano que se adapta ao crescimento acelerado do seu negócio.",
        monthlyPrice: 249,
        yearlyPrice: 199,
        ctaLabel: "Comprar Plano",
        ctaHref: "/register",
        features: [
          { label: "50 criações de modelos", included: true },
          { label: "5000 Gerações de Documentos", included: true },
          { label: "50 modelos personalizados", included: true },
          { label: "Suporte de Alta Prioridade", included: true },
          { label: "Assinaturas eletrônicas", included: true },
          { label: "Identidade Visual Personalizada", included: true },
          { label: "Recursos avançados Plus", included: true },
        ],
      },
    ],
    [],
  );

  return (
    <section className="w-full">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="inline-flex items-center justify-center rounded-full bg-surface-2 border border-border px-3 py-1">
          <span className="font-body text-xs font-extrabold tracking-[0.22em] text-text-muted">
            PLANOS
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-[-0.04em] text-text-primary max-w-[32ch] leading-[1.05]">
          Preços claros para cada etapa do seu negócio
        </h1>

        <p className="font-body text-base md:text-lg text-text-muted max-w-[64ch] leading-relaxed">
          Planos com preço fixo mensal ou anual. Os limites de gerações e modelos
          sobem conforme você cresce.
        </p>

        <div className="pt-2">
          <BillingToggle value={billing} onChange={setBilling} />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {plans.map((p) => (
          <PlanCard key={p.id} plan={p} billing={billing} />
        ))}
      </div>
    </section>
  );
}

