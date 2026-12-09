"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { services } from "@/data/services";
import { expertiseConnections } from "@/data/expertise-connections";
import { cn } from "@/lib/utils";

const CENTER_X = 50;
const CENTER_Y = 50;

function getNodePosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CENTER_X + Math.cos(angle) * 35,
    y: CENTER_Y + Math.sin(angle) * 37,
  };
}

export function ConnectedExpertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  if (!activeService) return null;

  const activeConnection = expertiseConnections[activeService.slug];
  const relatedServices = services.filter((service) =>
    activeConnection?.related.includes(service.slug)
  );

  return (
    <Section 
      id="connected-expertise" 
      dark 
      // ✅ Override default section padding
      className="relative isolate overflow-hidden py-10 md:py-14"
    >
      
      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-[length:60px_60px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/15 pb-3 sm:mb-6 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Connected Expertise
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / OUR ECOSYSTEM
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
            Different disciplines.
            <span className="block text-brand-gold">
              Connected by purpose.
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-[15px] md:justify-self-end">
            Expertise becomes more meaningful when
            connected. Our complementary capabilities
            bring different perspectives together
            across the property lifecycle.
          </p>
        </div>

        {/* Desktop ecosystem diagram */}
        {/* ✅ Flattened aspect ratio further to 2.2/1 to save even more vertical space */}
        <div className="relative mx-auto mt-6 hidden aspect-[2.2/1] max-w-5xl lg:block">
          
          {/* SVG architectural connections */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
          >
            {/* Decorative orbital rings */}
            {[15, 25, 35].map((radius) => (
              <ellipse
                key={radius}
                cx={CENTER_X}
                cy={CENTER_Y}
                rx={radius}
                ry={(radius * 37) / 35}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.6"
                strokeDasharray="4 6"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Centre-to-node connections */}
            {services.map((service, index) => {
              const position = getNodePosition(index, services.length);
              const isActive = activeIndex === index;
              const isRelated = activeConnection?.related.includes(service.slug);

              return (
                <line
                  key={service.id}
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={position.x}
                  y2={position.y}
                  stroke={
                    isActive
                      ? "#C5A572"
                      : isRelated
                      ? "rgba(197,165,114,0.5)"
                      : "rgba(255,255,255,0.15)"
                  }
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={isActive ? undefined : "5 5"}
                  vectorEffect="non-scaling-stroke"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Central brand node */}
          <div className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-gold/50 bg-[#171A19] shadow-[0_0_40px_rgba(161,132,92,0.12)] xl:size-32">
            <div className="absolute inset-3 rounded-full border border-white/10" />
            <div className="relative text-center">
              <span className="text-[8px] uppercase tracking-[0.3em] text-brand-gold xl:text-[9px]">
                Connected by
              </span>
              <p className="mt-1 font-heading text-xl font-semibold tracking-tight xl:mt-2 xl:text-2xl">
                AYRA
              </p>
              <p className="mt-0.5 text-[9px] tracking-[0.25em] text-white/70 xl:mt-1 xl:text-[10px]">
                SHELTERS
              </p>
              <span className="mx-auto mt-2 block h-px w-6 bg-brand-gold xl:mt-3 xl:w-8" />
            </div>
          </div>

          {/* Interactive service nodes */}
          {services.map((service, index) => {
            const position = getNodePosition(index, services.length);
            const isActive = activeIndex === index;
            const isRelated = activeConnection?.related.includes(service.slug);

            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="ecosystem-details"
                onClick={() => setActiveIndex(index)}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                className={cn(
                  "group absolute z-10 w-32 xl:w-36",
                  "-translate-x-1/2 -translate-y-1/2",
                  "border px-2 py-3 text-center",
                  "transition-colors duration-300",
                  "focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4",
                  isActive
                    ? "border-brand-gold bg-brand-gold text-primary"
                    : isRelated
                    ? "border-brand-gold/50 bg-[#242725] text-white"
                    : "border-white/20 bg-[#202321] text-white/75 hover:border-brand-gold"
                )}
              >
                <span
                  className={cn(
                    "block text-[9px] tracking-widest xl:text-[10px]",
                    isActive ? "text-primary/70" : "text-brand-gold"
                  )}
                >
                  / {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-heading text-[11px] font-medium leading-snug xl:text-xs">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile and tablet service selector */}
        <div
          role="group"
          aria-label="Select an area of expertise"
          className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:hidden"
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              aria-pressed={activeIndex === index}
              aria-controls="ecosystem-details"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "min-h-14 border p-2.5 text-left transition-colors duration-300",
                "focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-2",
                activeIndex === index
                  ? "border-brand-gold bg-brand-gold text-primary"
                  : "border-white/15 bg-white/5 text-white"
              )}
            >
              <span className="block text-[9px] opacity-60 sm:text-[10px]">
                / {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block font-heading text-xs font-medium sm:mt-1 sm:text-sm">
                {service.title}
              </span>
            </button>
          ))}
        </div>

        {/* Diagram legend */}
        <div className="mt-4 hidden flex-wrap justify-center gap-6 text-[11px] text-white/50 lg:flex">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-brand-gold" />
            Selected expertise
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 border-t border-dashed border-brand-gold/50" />
            Complementary expertise
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 border-t border-dashed border-white/20" />
            Ecosystem connection
          </div>
        </div>

        {/* Dynamic expertise information */}
        {/* ✅ Reduced padding and gap to save height */}
        <div
          id="ecosystem-details"
          className="
            mt-6 grid gap-6 border border-white/15 bg-white/[0.035] p-5
            md:p-6 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:p-8
          "
        >
          {/* Active service information */}
          <div aria-live="polite">
            <p className="text-eyebrow text-brand-gold">
              {String(activeIndex + 1).padStart(2, "0")} / {activeService.title}
            </p>
            <h3 className="mt-3 font-heading text-xl font-semibold leading-tight tracking-[-0.04em] sm:text-2xl md:text-3xl">
              {activeConnection?.headline ?? activeService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-[15px]">
              {activeConnection?.description ?? activeService.description}
            </p>
            <Link
              href={`/expertise/${activeService.slug}`}
              className="
                group mt-4 inline-flex min-h-10 items-center gap-2.5
                border-b border-brand-gold pb-1 text-sm font-medium text-brand-gold
                sm:mt-5 sm:gap-3
              "
            >
              Explore this expertise
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Complementary services */}
          <div className="border-t border-white/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-eyebrow text-brand-gold">
              Complementary expertise
            </p>
            <div className="mt-3 border-t border-white/15">
              {relatedServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    setActiveIndex(services.findIndex((item) => item.id === service.id))
                  }
                  className="
                    group flex w-full items-center justify-between gap-4
                    border-b border-white/15 py-3 text-left
                    transition-colors hover:text-brand-gold
                    focus-visible:outline-2 focus-visible:outline-brand-gold
                  "
                >
                  <span className="font-heading text-sm font-medium">
                    {service.title}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-brand-gold" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Closing editorial statement */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            The Ayra Ecosystem
          </span>
          <p className="font-heading text-sm font-medium text-brand-gold sm:text-base">
            Stronger when connected.
          </p>
        </div>
      </Container>
    </Section>
  );
}