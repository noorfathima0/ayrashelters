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
    /* Slightly reduced top padding */
    <section className="relative isolate overflow-hidden bg-background pb-10 pt-24 md:pb-14 md:pt-28">

      {/* Background architectural grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.025]
          bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      <Container>
        {/* Breadcrumb - tightened */}
        <nav aria-label="Breadcrumb" className="mb-5 md:mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-secondary">
            <li>
              <Link href="/" className="hover:text-accent-dark">Home</Link>
            </li>
            <li aria-hidden="true"><ChevronRight size={13} /></li>
            <li>
              <Link href="/expertise" className="hover:text-accent-dark">Our Expertise</Link>
            </li>
            <li aria-hidden="true"><ChevronRight size={13} /></li>
            <li aria-current="page" className="font-medium text-primary">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-y border-border py-3">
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

        {/* Main hero composition - reduced py again */}
        <div className="grid items-center gap-8 py-6 md:py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-12">
          
          {/* Left — Editorial content */}
          <div className="relative min-w-0">
            {/* Service indicator */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10 shrink-0 bg-accent-dark" />
              <p className="text-eyebrow text-accent-dark">
                {service.title}
              </p>
            </div>

            {/* Main heading - scaled slightly down */}
            <h1 className="font-heading text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-primary wrap-break-word">
              <span className="sr-only">{service.title}: </span>
              <span className="block">{detail.hero.headline}</span>
              <span className="mt-1 block text-accent-dark">
                {detail.hero.accent}
              </span>
            </h1>

            {/* Introduction */}
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-secondary">
              {detail.hero.introduction}
            </p>

            {/* Primary enquiry - tightened */}
            <div className="mt-6">
              <a
                href={`https://wa.me/918778785266?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group inline-flex min-h-11 items-center justify-center gap-4
                  rounded-button bg-primary px-5 py-3 text-sm font-medium text-white
                  transition-colors hover:bg-accent-dark
                  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-dark
                "
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Explore service */}
            <a
              href="#service-overview"
              className="group mt-3 inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary transition-colors hover:text-accent-dark"
            >
              Explore This Service
              <ArrowDown
                size={16}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-y-1"
              />
            </a>

            {/* Service capability indicator - tightened */}
            <div className="mt-6 flex items-center gap-4 border-t border-border pt-4">
              <span className="font-heading text-2xl font-semibold tracking-tighter text-accent-dark">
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
              className="pointer-events-none absolute -bottom-3 -right-3 h-[95%] w-[95%] border border-accent-dark/40"
            />

            <div className="relative isolate overflow-hidden rounded-card bg-primary text-brand-gold">
              
              {/* Technical background grid */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 -z-10 opacity-[0.06]
                  bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
                  bg-size-[35px_35px]
                "
              />

              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute left-1/2 top-1/2 -z-10
                  size-64 -translate-x-1/2 -translate-y-1/2
                  rounded-full bg-brand-gold/10 blur-[100px]
                "
              />

              {/* Blueprint header - tightened */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-5 md:py-4">
                <div className="flex items-center gap-3">
                  <Crosshair size={18} strokeWidth={1} aria-hidden="true" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] md:text-[10px]">
                      Ayra Design Studies
                    </p>
                    <p className="mt-0.5 text-[9px] text-white/40 md:text-[10px]">
                      Conceptual Illustration
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-white/50 md:text-xs">
                  FIG. {service.id}
                </span>
              </div>

              {/* Animated technical drawing */}
              <div className="relative overflow-hidden px-3 py-5 md:px-5 md:py-6">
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

              {/* Blueprint caption - tightened */}
              <div className="border-t border-white/10 px-4 py-4 md:px-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/45 md:text-[10px]">
                      Design Philosophy
                    </p>
                    <p className="mt-1 font-heading text-base font-medium tracking-tight text-white md:text-lg">
                      {detail.hero.imageStatement}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-brand-gold/70 md:text-xs">
                    NTS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service navigation bar - tightened */}
        <div className="grid grid-cols-2 border-y border-border">
          
          {/* Previous service */}
          <Link
            href={`/expertise/${previousService.slug}`}
            className="
              group flex min-w-0 items-center gap-3 border-r border-border
              py-4 pr-4 transition-colors hover:bg-primary/0.025
              md:gap-4 md:py-5 md:pr-6
            "
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent-dark group-hover:bg-accent-dark group-hover:text-white md:size-10">
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-widest text-secondary md:text-[10px]">
                Previous Service
              </p>
              <p className="mt-1 font-heading text-xs font-medium text-primary transition-colors group-hover:text-accent-dark md:text-sm">
                {previousService.title}
              </p>
            </div>
          </Link>

          {/* Next service */}
          <Link
            href={`/expertise/${nextService.slug}`}
            className="
              group flex min-w-0 items-center justify-end gap-3 py-4 pl-4
              text-right transition-colors hover:bg-primary/0.025
              md:gap-4 md:py-5 md:pl-6
            "
          >
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-widest text-secondary md:text-[10px]">
                Next Service
              </p>
              <p className="mt-1 font-heading text-xs font-medium text-primary transition-colors group-hover:text-accent-dark md:text-sm">
                {nextService.title}
              </p>
            </div>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent-dark group-hover:bg-accent-dark group-hover:text-white md:size-10">
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Service index indicator */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {services.map((item) => (
              <Link
                key={item.slug}
                href={`/expertise/${item.slug}`}
                aria-label={item.title}
                aria-current={item.slug === service.slug ? "page" : undefined}
                className="flex h-8 min-w-6 items-center justify-center"
              >
                <span
                  className={`
                    block h-1.5 rounded-full transition-colors
                    ${item.slug === service.slug ? "w-7 bg-accent-dark" : "w-1.5 bg-border hover:bg-accent-dark"}
                  `}
                />
              </Link>
            ))}
            <span className="ml-2 text-[10px] tracking-widest text-secondary">
              {service.id} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
          <p className="text-xs font-medium text-accent-dark">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </section>
  );
}