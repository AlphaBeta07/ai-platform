export type Currency = "USD" | "INR" | "EUR";
export type BillingCycle = "monthly" | "annual";
export type Tier = "Starter" | "Pro" | "Enterprise" | "Support";

export interface PricingTier {
  name: Tier;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

/* ─── Multi-Dimensional Pricing Matrix ─────────────────────────────────────
 * Structure: basePriceUSD[tier] × regionalMultiplier[currency] × billingMultiplier
 *
 * Annual discount = flat 20% off → multiply by 0.8
 * Regional tariff variables adjust for PPP and regional market rates.
 */

export const BASE_PRICE_USD: Record<Tier, number> = {
  Starter: 29,
  Pro: 79,
  Enterprise: 199,
  Support: 49,
};

export const REGIONAL_MULTIPLIER: Record<Currency, number> = {
  USD: 1.0,
  INR: 83.2,     // ~₹83 per $1 with slight local premium
  EUR: 0.93,     // €0.93 per $1
};

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
};

export const ANNUAL_DISCOUNT = 0.8;

export function computePrice(
  tier: Tier,
  currency: Currency,
  cycle: BillingCycle
): string {
  const base = BASE_PRICE_USD[tier];
  const regional = REGIONAL_MULTIPLIER[currency];
  const billing = cycle === "annual" ? ANNUAL_DISCOUNT : 1.0;

  const raw = base * regional * billing;

  if (currency === "INR") {
    return Math.round(raw).toLocaleString("en-IN");
  }
  if (currency === "EUR") {
    return raw.toFixed(0);
  }
  return raw.toFixed(0);
}

export const TIERS: PricingTier[] = [
  {
    name: "Starter",
    description: "Perfect for small teams and solo builders getting started with AI automation.",
    features: [
      "Up to 5 automation pipelines",
      "10,000 API calls / month",
      "Standard data connectors",
      "Email support",
      "Basic analytics dashboard",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    description: "Built for growing teams that need advanced AI capabilities and priority support.",
    features: [
      "Unlimited pipelines",
      "500,000 API calls / month",
      "Advanced AI model access",
      "Priority support (24h SLA)",
      "Custom integrations",
      "Advanced analytics",
      "Team collaboration",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Mission-critical deployments with dedicated infrastructure and SLAs.",
    features: [
      "Everything in Pro",
      "Unlimited API calls",
      "Dedicated infrastructure",
      "99.99% uptime SLA",
      "Custom model fine-tuning",
      "On-premise deployment",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
  },
  {
    name: "Support",
    description: "Premium support package to complement any plan with hands-on guidance.",
    features: [
      "Dedicated success manager",
      "4h response SLA",
      "Implementation support",
      "Quarterly reviews",
      "Priority escalation",
    ],
    cta: "Add Support",
  },
];
