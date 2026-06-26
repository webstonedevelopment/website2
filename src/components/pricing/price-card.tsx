import { Check } from "@phosphor-icons/react/dist/ssr";
import { CtaLink } from "@/components/cta-link";
import { currency, type Tier } from "@/lib/pricing";
import { cn } from "@/lib/utils";

function money(n: number) {
  return `${currency}${n.toLocaleString("en-US")}`;
}

export function PriceCard({ tier }: { tier: Tier }) {
  const isCustom = tier.monthly === null || tier.setup === null;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-[1.75rem] border p-8 transition-colors duration-300",
        tier.highlight
          ? "border-accent/40 bg-card-2 shadow-[0_0_0_1px_rgba(245,181,68,0.12),0_30px_80px_-40px_rgba(245,181,68,0.35)]"
          : "border-line bg-card",
      )}
    >
      {tier.highlight && (
        <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-medium text-on-accent">
          Most popular
        </span>
      )}

      <h3 className="font-display text-2xl font-semibold tracking-tight">
        {tier.name}
      </h3>
      <p className="mt-1 text-sm text-ink/55">{tier.tagline}</p>

      <div className="mt-6 border-t border-line pt-6">
        {isCustom ? (
          <p className="font-display text-4xl font-semibold tracking-tight">
            Custom
          </p>
        ) : (
          <>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-semibold tracking-tight">
                {money(tier.monthly as number)}
              </span>
              <span className="text-sm text-ink/50">/ month</span>
            </div>
            <p className="mt-1.5 text-sm text-ink/45">
              plus {money(tier.setup as number)} one-time setup
            </p>
          </>
        )}
      </div>

      <p className="mt-6 text-sm leading-relaxed text-ink/60">{tier.blurb}</p>

      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-ink/75">
            <Check
              weight="bold"
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <CtaLink
          href="/start"
          variant={tier.highlight ? "primary" : "secondary"}
          magnetic={false}
          className="w-full justify-between text-sm"
        >
          {tier.ctaLabel}
        </CtaLink>
      </div>
    </div>
  );
}
