"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { plans, type Plan } from "@/lib/pricing";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function priceLabel(plan: Plan, annual: boolean) {
  if (plan.customPrice) return plan.customPrice;
  const value = annual ? plan.priceAnnual : plan.priceMonthly;
  if (value === 0) return "Free";
  if (value === null) return "Custom";
  return `$${value}`;
}

export function PricingTable() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <span
          className={cn(
            "text-sm",
            !annual ? "text-foreground" : "text-muted",
          )}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual((v) => !v)}
          className={cn(
            "relative h-6 w-11 rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70",
            annual ? "border-accent/50 bg-accent/20" : "border-border bg-surface-2",
          )}
        >
          <span
            className={cn(
              "absolute left-[2px] top-[2px] h-[18px] w-[18px] rounded-full bg-accent transition-transform duration-200",
              annual ? "translate-x-[20px]" : "translate-x-0",
            )}
          />
        </button>
        <span
          className={cn("text-sm", annual ? "text-foreground" : "text-muted")}
        >
          Annual
          <span className="ml-1.5 rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">
            Save ~20%
          </span>
        </span>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} annual={annual} />
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-2">
        Cloud is in early access. Prices shown are indicative and finalize at
        launch. Cloud signups are currently closed.
      </p>
    </div>
  );
}

function PlanCard({ plan, annual }: { plan: Plan; annual: boolean }) {
  return (
    <div
      className={cn(
        "surface-card relative flex flex-col p-7",
        plan.featured && "ring-1 ring-accent/50",
      )}
    >
      {plan.badge ? (
        <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          {plan.badge}
        </span>
      ) : null}

      <h3 className="text-lg font-semibold">{plan.name}</h3>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-4xl font-semibold tracking-tight">
          {priceLabel(plan, annual)}
        </span>
        {plan.priceMonthly && plan.priceMonthly > 0 ? (
          <span className="text-sm text-muted">/mo</span>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{plan.tagline}</p>

      <PlanCta plan={plan} />

      <ul className="mt-7 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span className="text-muted">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlanCta({ plan }: { plan: Plan }) {
  const base =
    "mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-all";
  const secondary =
    "border border-border-strong bg-surface text-foreground hover:border-accent/50 hover:bg-surface-2";

  if (plan.action === "install") {
    return (
      <a href={plan.href} className={cn(base, secondary)}>
        {plan.cta}
      </a>
    );
  }
  if (plan.action === "contact") {
    return (
      <a
        href={`mailto:${siteConfig.contactEmail}?subject=WebReaper%20Enterprise`}
        className={cn(base, secondary)}
      >
        {plan.cta}
      </a>
    );
  }
  return (
    <span className={cn(base, "border border-border bg-surface-2 text-muted")}>
      {plan.cta}
    </span>
  );
}
