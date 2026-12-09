import { Crosshair } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { Service } from "@/data/services";

import {
  serviceOverviews,
} from "@/data/service-overviews";

interface ServiceOverviewProps {
  service: Service;
}

export function ServiceOverview({
  service,
}: ServiceOverviewProps) {

  const overview = serviceOverviews[service.slug];

  return (
    <Section
      id="service-overview"
      // ✅ Override default padding and fix scroll margin
      className="relative isolate overflow-hidden scroll-mt-20 bg-background py-10 md:py-14"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Understanding the Service
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / OVERVIEW
          </span>
        </div>

        {/* Editorial composition */}
        <div className="grid gap-6 py-6 md:gap-8 md:py-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-10">
          
          {/* Left — Editorial statement */}
          <div className="relative min-w-0">
            <div className="mb-4 flex items-center gap-3 sm:gap-4">
              <span className="h-px w-8 shrink-0 bg-accent-dark" />
              <p className="text-eyebrow text-accent-dark">
                The Perspective
              </p>
            </div>

            {/* Heading size clamped */}
            <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-primary text-balance">
              <span className="block">{overview.headline}</span>
              <span className="mt-1 block text-accent-dark sm:mt-2">
                {overview.accent}
              </span>
            </h2>
          </div>

          {/* Right — Service narrative */}
          <div className="flex flex-col justify-end">
            <div className="mb-3 flex items-center gap-3 sm:mb-4">
              <Crosshair size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent-dark" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
                Expertise / {service.id}
              </span>
            </div>

            {/* Tightened text spacing */}
            <div className="space-y-2.5 sm:space-y-3">
              {overview.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm leading-relaxed text-secondary sm:text-[15px]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 sm:mt-5">
              <span className="h-px w-6 bg-accent-dark" />
              <span className="text-xs font-medium text-accent-dark">
                The Ayra Approach
              </span>
            </div>
          </div>
        </div>

        {/* Focus areas heading */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-3 sm:py-4">
          <div>
            <p className="text-eyebrow text-accent-dark">
              What We Focus On
            </p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-secondary">
            {String(overview.focusAreas.length).padStart(2, "0")} Focus Areas
          </span>
        </div>

        {/* Focus area cards */}
        <div className="grid overflow-hidden rounded-card border border-border md:grid-cols-3">
          {overview.focusAreas.map((area, index) => (
            <article
              key={area.id}
              className={`
                group relative isolate flex flex-col
                overflow-hidden border-border bg-background p-5
                transition-colors duration-500 hover:bg-primary
                sm:p-6
                ${index !== overview.focusAreas.length - 1 ? "border-b md:border-b-0 md:border-r" : ""}
              `}
            >
              {/* Decorative background number */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-4 -right-2 -z-10
                  select-none font-heading text-[6rem] font-semibold
                  leading-none tracking-[-0.1em] text-transparent opacity-15
                  transition-opacity duration-500 group-hover:opacity-30
                "
                style={{ WebkitTextStroke: "1px #A1845C" }}
              >
                {area.id}
              </span>

              {/* Animated top accent */}
              <span
                aria-hidden="true"
                className="
                  absolute left-0 top-0 h-0.5 w-full origin-left
                  scale-x-0 bg-brand-gold transition-transform duration-500
                  motion-safe:group-hover:scale-x-100 motion-reduce:group-hover:scale-x-100
                "
              />

              {/* Card identification */}
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-accent-dark transition-colors duration-300 group-hover:text-brand-gold">
                  / {area.id}
                </span>
                <span
                  aria-hidden="true"
                  className="
                    relative flex size-7 items-center justify-center
                    rounded-full border border-border
                    transition-colors duration-300 group-hover:border-brand-gold/50
                  "
                >
                  <Crosshair
                    size={14}
                    strokeWidth={1}
                    className="
                      text-accent-dark transition-all duration-500
                      group-hover:text-brand-gold motion-safe:group-hover:rotate-90
                    "
                  />
                </span>
              </div>

              {/* Card content - removed forced min-height */}
              <div className="mt-8 pt-2 sm:mt-10">
                <span
                  aria-hidden="true"
                  className="
                    mb-2 block h-px w-6 bg-accent-dark
                    transition-all duration-500 group-hover:w-12 group-hover:bg-brand-gold
                  "
                />
                <h3 className="max-w-xs font-heading text-lg font-medium leading-tight tracking-tight text-primary transition-colors duration-300 group-hover:text-white sm:text-xl">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary transition-colors duration-300 group-hover:text-white/70">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Closing editorial strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 sm:mt-5 sm:pb-5">
          <div className="flex items-center gap-3">
            <span className="size-1.5 shrink-0 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              Ayra / {service.title}
            </span>
          </div>
          <p className="font-heading text-sm font-medium tracking-tight text-accent-dark sm:text-base">
            {overview.closingStatement}
          </p>
        </div>
      </Container>
    </Section>
  );
}