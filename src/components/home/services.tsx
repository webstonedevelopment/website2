import Image from "next/image";
import {
  Browser,
  MagnifyingGlass,
  PenNib,
  ShareNetwork,
  Check,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { services, type Service } from "@/lib/services";
import { cn } from "@/lib/utils";

const icons: Record<string, typeof Browser> = {
  web: Browser,
  seo: MagnifyingGlass,
  brand: PenNib,
  social: ShareNetwork,
};

// Bento spans: web spans 2, then 1 / 1 / 2. Sums to 3 per row, zero empty cells.
const spans: Record<string, string> = {
  web: "md:col-span-2",
  seo: "md:col-span-1",
  brand: "md:col-span-1",
  social: "md:col-span-2",
};

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight">
            Everything your business needs, under one roof.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/60">
            Four services, one team, zero handoffs. Pick what you need today and
            add the rest as you grow.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 0.06}
              className={cn(spans[service.id], "min-h-full")}
            >
              <ServiceCard service={service} feature={service.feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  feature,
}: {
  service: Service;
  feature?: boolean;
}) {
  const IconCmp = icons[service.id];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card p-7 shadow-[inset_0_1px_0_rgba(244,243,239,0.04)] transition-all duration-500 ease-fluid hover:border-line-strong hover:-translate-y-0.5",
        feature && "md:p-9",
      )}
    >
      {/* Visual variety per cell: feature + social carry imagery, the rest a tint. */}
      {feature ? (
        <>
          <Image
            src="https://picsum.photos/seed/webstrakt-web-build/1200/900"
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="photo-treat object-cover opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
        </>
      ) : service.id === "social" ? (
        <>
          <Image
            src="https://picsum.photos/seed/webstrakt-social-feed/900/700"
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="photo-treat object-cover opacity-[0.1]"
          />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/[0.06] blur-2xl"
        />
      )}

      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink/[0.03] text-accent">
            <IconCmp weight="light" className="h-5 w-5" />
          </span>
          {feature && (
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent/80">
              Our main craft
            </span>
          )}
        </div>

        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
          {service.name}
        </h3>
        <p className="mt-2 text-[15px] font-medium text-ink/80">
          {service.short}
        </p>
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed text-ink/55",
            feature ? "max-w-md" : "",
          )}
        >
          {service.body}
        </p>

        <ul
          className={cn(
            "mt-6 grid gap-x-6 gap-y-2.5",
            feature ? "sm:grid-cols-2" : "grid-cols-1",
          )}
        >
          {service.includes.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm text-ink/70"
            >
              <Check weight="bold" className="h-3.5 w-3.5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
