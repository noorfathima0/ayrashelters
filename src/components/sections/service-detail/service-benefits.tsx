import {
  Layers3,
  Crosshair,
  Compass,
  ScanLine,
  ArrowUpRight,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { Service } from "@/data/services";

import {
  serviceBenefits,
} from "@/data/service-benefits";

interface ServiceBenefitsProps {
  service: Service;
}

const benefitIcons = [
  Layers3,
  Crosshair,
  Compass,
  ScanLine,
];

export function ServiceBenefits({
  service,
}: ServiceBenefitsProps) {
  const content = serviceBenefits[service.slug];

  return (
    <Section
      id="why-ayra"
      className="relative isolate overflow-hidden scroll-mt-28"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Why Ayra
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            05 / THE DIFFERENCE
          </span>
        </div>

        {/* Main composition - reduced py significantly */}
        <div className="grid gap-10 py-8 md:py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-12">
          
          {/* Left — Architectural manifesto */}
          <div className="relative min-w-0">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 shrink-0 bg-accent-dark" />
              <p className="text-eyebrow text-accent-dark">
                The Ayra Difference
              </p>
            </div>

            {/* Reduced heading size */}
            <h2 className="font-heading text-[clamp(2.25rem,3.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-primary">
              <span className="block">{content.headline}</span>
              <span className="mt-2 block text-accent-dark">
                {content.accent}
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary md:text-base">
              {content.introduction}
            </p>

            {/* Decorative architectural motif - heavily reduced height and margins */}
            <div
              aria-hidden="true"
              className="relative mt-8 hidden h-28 max-w-240px overflow-hidden lg:block"
            >
              <svg
                viewBox="0 0 320 180"
                fill="none"
                className="h-full w-full text-accent-dark"
              >
                <g stroke="currentColor" strokeWidth="0.8" opacity="0.3">
                  <rect x="20" y="20" width="130" height="130" />
                  <rect x="85" y="20" width="130" height="130" />
                  <rect x="150" y="20" width="130" height="130" />
                  <path d="M20 20 L150 150" />
                  <path d="M85 20 L215 150" />
                  <path d="M150 20 L280 150" />
                  <path d="M20 150 L150 20" />
                  <path d="M85 150 L215 20" />
                  <path d="M150 150 L280 20" />
                  <path d="M0 85 H320" strokeDasharray="4 6" />
                </g>
                <g stroke="currentColor" strokeWidth="1.2">
                  <circle cx="150" cy="85" r="5" />
                  <path d="M140 85 H160 M150 75 V95" />
                </g>
              </svg>
            </div>

            <p className="mt-4 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-secondary lg:block">
              Principles / {service.id}
            </p>
          </div>

          {/* Right — Service-specific benefits */}
          <div className="border-t border-border">
            {content.benefits.map((benefit, index) => {
              const Icon = benefitIcons[index % benefitIcons.length];

              return (
                <article
                  key={benefit.title}
                  className="group relative border-b border-border py-5 md:py-6"
                >
                  {/* Expanding accent line */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute bottom-0 left-0 h-px w-0 bg-accent-dark
                      transition-[width] duration-500 group-hover:w-full
                      motion-reduce:transition-none
                    "
                  />

                  <div className="flex items-start gap-3 md:gap-5">
                    {/* Benefit number */}
                    <span className="mt-1.5 shrink-0 font-mono text-[10px] text-accent-dark md:text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Benefit content */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-lg font-medium tracking-tight text-primary transition-colors group-hover:text-accent-dark md:text-xl">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-secondary">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Technical icon - reduced size */}
                    <div
                      aria-hidden="true"
                      className="
                        flex size-9 shrink-0 items-center justify-center
                        rounded-full border border-border text-accent-dark
                        transition-colors duration-300 group-hover:border-primary
                        group-hover:bg-primary group-hover:text-brand-gold md:size-11
                      "
                    >
                      <Icon size={18} strokeWidth={1.2} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Closing editorial strip - tightened */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
          <div className="flex items-center gap-3">
            <span className="size-1.5 bg-accent-dark" />
            <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              The Ayra Difference
            </p>
          </div>
          <div className="flex items-center gap-3 text-accent-dark">
            <p className="font-heading text-sm font-medium">
              {content.closingStatement}
            </p>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </div>
        </div>
      </Container>
    </Section>
  );
}