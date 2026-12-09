import {
  ArrowUpRight,
  Phone,
  Mail,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import {
  ServiceEnquiryForm,
} from "@/components/forms/service-enquiry-form";

import type { Service } from "@/data/services";

import {
  serviceCTAContent,
} from "@/data/service-cta";

interface ServiceCTAProps {
  service: Service;
}

export function ServiceCTA({
  service,
}: ServiceCTAProps) {

  const content = serviceCTAContent[service.slug];

  return (
    <Section
      id="service-enquiry"
      dark
      // ✅ Override default section padding and fix scroll margin
      className="relative isolate overflow-hidden scroll-mt-20 py-10 md:py-14"
    >
      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-[length:80px_80px]
        "
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-40 bottom-0 -z-10
          size-100 rounded-full bg-brand-gold/[0.07] blur-[120px]
        "
      />

      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Let&apos;s Build Together
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            04 / CONNECT
          </span>
        </div>

        {/* Main composition */}
        <div className="grid gap-6 py-6 md:gap-8 md:py-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-10">
          
          {/* Left — Personalized service statement */}
          <div className="relative min-w-0">
            {/* Service reference */}
            <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
              <Crosshair size={16} strokeWidth={1} aria-hidden="true" className="shrink-0 text-brand-gold" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                Service {service.id} / {service.title}
              </span>
            </div>

            {/* ✅ Reduced heading clamp max from 5.5rem to 3.75rem */}
            <h2 className="font-heading text-[clamp(2rem,3.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white text-balance">
              <span className="block">{content.headline}</span>
              <span className="mt-1 block text-brand-gold sm:mt-2">
                {content.accent}
              </span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 sm:mt-4 sm:text-[15px]">
              {content.description}
            </p>

            {/* Direct contact options - reduced margins and heights */}
            <div className="mt-5 max-w-md border-t border-white/15 sm:mt-6">
              {/* Telephone */}
              <a
                href="tel:+917892822219"
                className="group flex items-center gap-3 border-b border-white/15 py-3 sm:gap-4 sm:py-3.5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-brand-gold transition-colors group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-primary sm:size-10">
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-widest text-white/45 sm:text-[10px]">Speak With Us</p>
                  <p className="mt-0.5 font-heading text-sm font-medium text-white transition-colors group-hover:text-brand-gold sm:mt-1 sm:text-base">
                    +91 78928 22219
                  </p>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-brand-gold" />
              </a>

              {/* Email */}
              <a
                href="mailto:info@ayrashelters.com"
                className="group flex items-center gap-3 border-b border-white/15 py-3 sm:gap-4 sm:py-3.5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-brand-gold transition-colors group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-primary sm:size-10">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-widest text-white/45 sm:text-[10px]">Write To Us</p>
                  <p className="mt-0.5 break-all font-heading text-sm font-medium text-white transition-colors group-hover:text-brand-gold sm:mt-1">
                    info@ayrashelters.com
                  </p>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-brand-gold" />
              </a>
            </div>

            {/* Closing statement */}
            <div className="mt-5 flex items-center gap-3 sm:mt-6">
              <span className="h-px w-6 bg-brand-gold" />
              <p className="text-xs font-medium text-brand-gold">
                Every ambition deserves a starting point.
              </p>
            </div>
          </div>

          {/* Right — Personalized enquiry panel */}
          <div className="relative min-w-0">
            {/* Offset architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-[96%] w-[96%] border border-brand-gold/20 sm:-bottom-3 sm:-right-3"
            />

            <div className="relative overflow-hidden rounded-card border border-white/15 bg-white/[0.035]">
              
              {/* Form panel heading */}
              <div className="border-b border-white/15 px-4 py-3 sm:px-5 sm:py-4">
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-brand-gold sm:text-[10px]">
                    Personalized Enquiry
                  </p>
                  <span className="shrink-0 font-mono text-[9px] text-white/40 sm:text-[10px]">
                    REF. {service.id}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-medium tracking-tight text-white sm:text-xl">
                  Start your conversation.
                </h3>
                <p className="mt-1 text-[11px] text-white/50 sm:text-xs">
                  Tell us a little about what you have in mind.
                </p>
              </div>

              {/* Service-specific form */}
              <div className="p-3.5 sm:p-4 md:p-5">
                <ServiceEnquiryForm key={service.slug} service={service} />
              </div>
            </div>
          </div>
        </div>

        {/* Closing brand strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3.5 sm:gap-4 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="size-1.5 bg-brand-gold sm:size-2" />
            <span className="font-heading text-[11px] font-medium tracking-widest text-white sm:text-xs">
              AYRA SHELTERS
            </span>
          </div>
          <p className="font-heading text-[11px] font-medium text-brand-gold sm:text-xs">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}