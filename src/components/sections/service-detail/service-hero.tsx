import Link from "next/link";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import {
  services,
  type Service,
} from "@/data/services";

import type { ServiceDetail } from "@/data/service-details";

import { ServiceBlueprint } from "./service-blueprint";

interface ServiceHeroProps {
  service: Service;
  detail: ServiceDetail;
}

export function ServiceHero({
  service,
  detail,
}: ServiceHeroProps) {

  const currentIndex = services.findIndex(
    (item) => item.slug === service.slug
  );

  const previousService =
    currentIndex > 0
      ? services[currentIndex - 1]
      : services[services.length - 1];

  const nextService =
    currentIndex < services.length - 1
      ? services[currentIndex + 1]
      : services[0];

  const whatsappMessage = encodeURIComponent(
    `Hello Ayra Shelters, I would like to know more about your ${service.title} services and discuss my requirements.`
  );

  return (
    // ✅ Reduced top padding to sit closer to the sticky navbar
    <section className="relative isolate overflow-hidden bg-background pb-10 pt-15 md:pb-14 md:pt-24 lg:pt-20">

      {/* Background architectural grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.025]
          bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)]
          bg-[length:80px_80px]
        "
      />

      <Container>

        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-border py-2.5 sm:py-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              {service.category}
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            SERVICE / {service.id}
          </span>
        </div>

        {/* Main hero composition */}
        <div className="grid items-center gap-6 py-6 md:gap-8 md:py-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-5">
          
          {/* Left — Editorial content */}
          <div className="relative min-w-0">
            {/* Service indicator */}
            <div className="mb-3 flex items-center gap-3 sm:mb-4 sm:gap-4">
              <span className="h-px w-8 shrink-0 bg-accent-dark sm:w-10" />
              <p className="text-eyebrow text-accent-dark">
                {service.title}
              </p>
            </div>

            {/* Main heading - slightly reduced size */}
            <h1 className="font-heading text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-primary wrap-break-word">
              <span className="sr-only">{service.title}: </span>
              <span className="block">{detail.hero.headline}</span>
              <span className="mt-1 block text-accent-dark">
                {detail.hero.accent}
              </span>
            </h1>

            {/* Introduction */}
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-secondary sm:mt-4 sm:text-[15px]">
              {detail.hero.introduction}
            </p>

            {/* Primary enquiry */}
            <div className="mt-5 sm:mt-6">
              <a
                href={`https://wa.me/918778785266?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group inline-flex min-h-10 items-center justify-center gap-3
                  rounded-button bg-primary px-4 py-2.5 text-sm font-medium text-white
                  transition-colors hover:bg-accent-dark
                  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-dark
                  sm:min-h-11 sm:px-5 sm:py-3 sm:gap-4
                "
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Explore service */}
            <a
              href="#service-overview"
              className="group mt-2.5 inline-flex min-h-9 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent-dark sm:mt-3 sm:gap-3"
            >
              Explore This Service
              <ArrowDown
                size={15}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-y-0.5"
              />
            </a>

            {/* Service capability indicator */}
            <div className="mt-5 flex items-center gap-3 border-t border-border pt-3 sm:mt-6 sm:gap-4 sm:pt-4">
              <span className="font-heading text-xl font-semibold tracking-tighter text-accent-dark sm:text-2xl">
                {String(service.subServices.length).padStart(2, "0")}
              </span>
              <div>
                <p className="text-xs font-medium text-primary">
                  Service Capabilities
                </p>
                <p className="mt-0.5 text-[11px] text-secondary">
                  Expertise built around your requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Animated blueprint panel */}
          <div className="blueprint-panel-enter relative min-w-0">
            
            {/* Offset technical frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-[95%] w-[95%] border border-accent-dark/40 sm:-bottom-3 sm:-right-3"
            />

            <div className="relative isolate overflow-hidden rounded-card bg-primary text-brand-gold">
              
              {/* Technical background grid */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 -z-10 opacity-[0.06]
                  bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
                  bg-[length:35px_35px]
                "
              />

              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute left-1/2 top-1/2 -z-10
                  size-48 -translate-x-1/2 -translate-y-1/2
                  rounded-full bg-brand-gold/10 blur-[80px]
                  sm:size-56 md:size-64 sm:blur-[100px]
                "
              />

              {/* Blueprint header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Crosshair size={16} strokeWidth={1} aria-hidden="true" className="sm:size-18" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] md:text-[10px]">
                      Ayra Design Studies
                    </p>
                    <p className="mt-0.5 text-[9px] text-white/40 md:text-[10px]">
                      Conceptual Illustration
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[9px] text-white/50 sm:text-[10px] md:text-xs">
                  FIG. {service.id}
                </span>
              </div>

              {/* Animated technical drawing */}
              <div className="relative overflow-hidden px-2 py-4 sm:px-3 sm:py-5 md:px-5 md:py-6">
                <ServiceBlueprint slug={service.slug} />
                
                {/* Scanning line */}
                <div
                  aria-hidden="true"
                  className="
                    blueprint-scan pointer-events-none absolute left-0 right-0
                    h-px bg-brand-gold/60 shadow-[0_0_18px_#C5A572]
                  "
                />
              </div>

              {/* Blueprint caption */}
              <div className="border-t border-white/10 px-3 py-3 sm:px-4 sm:py-3.5 md:px-5">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/45 md:text-[10px]">
                      Design Philosophy
                    </p>
                    <p className="mt-1 font-heading text-sm font-medium tracking-tight text-white sm:text-base md:text-lg">
                      {detail.hero.imageStatement}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] text-brand-gold/70 sm:text-[10px] md:text-xs">
                    NTS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service navigation bar */}
        <div className="grid grid-cols-2 border-y border-border">
          
          {/* Previous service */}
          <Link
            href={`/expertise/${previousService.slug}`}
            className="
              group flex min-w-0 items-center gap-2.5 border-r border-border
              py-3 pr-3 transition-colors hover:bg-primary/0.025
              sm:gap-3 sm:py-4 sm:pr-4 md:gap-4 md:py-5 md:pr-6
            "
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent-dark group-hover:bg-accent-dark group-hover:text-white sm:size-8 md:size-10">
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" className="sm:size-16" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-widest text-secondary md:text-[10px]">
                Previous Service
              </p>
              <p className="mt-1 truncate font-heading text-xs font-medium text-primary transition-colors group-hover:text-accent-dark md:text-sm">
                {previousService.title}
              </p>
            </div>
          </Link>

          {/* Next service */}
          <Link
            href={`/expertise/${nextService.slug}`}
            className="
              group flex min-w-0 items-center justify-end gap-2.5 py-3 pl-3
              text-right transition-colors hover:bg-primary/0.025
              sm:gap-3 sm:py-4 sm:pl-4 md:gap-4 md:py-5 md:pl-6
            "
          >
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-widest text-secondary md:text-[10px]">
                Next Service
              </p>
              <p className="mt-1 truncate font-heading text-xs font-medium text-primary transition-colors group-hover:text-accent-dark md:text-sm">
                {nextService.title}
              </p>
            </div>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent-dark group-hover:bg-accent-dark group-hover:text-white sm:size-8 md:size-10">
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" className="sm:size-16" />
            </span>
          </Link>
        </div>

        {/* Service index indicator */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-5 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {services.map((item) => (
              <Link
                key={item.slug}
                href={`/expertise/${item.slug}`}
                aria-label={item.title}
                aria-current={item.slug === service.slug ? "page" : undefined}
                className="flex h-7 min-w-5 items-center justify-center sm:h-8 sm:min-w-6"
              >
                <span
                  className={`
                    block h-1.5 rounded-full transition-colors
                    ${item.slug === service.slug ? "w-6 bg-accent-dark sm:w-7" : "w-1.5 bg-border hover:bg-accent-dark"}
                  `}
                />
              </Link>
            ))}
            <span className="ml-1.5 text-[9px] tracking-widest text-secondary sm:ml-2 sm:text-[10px]">
              {service.id} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
          <p className="text-[11px] font-medium text-accent-dark sm:text-xs">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </section>
  );
}