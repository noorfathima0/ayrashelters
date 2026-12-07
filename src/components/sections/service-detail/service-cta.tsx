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
      className="relative isolate overflow-hidden scroll-mt-28"
    >
      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-40 bottom-0 -z-10
          size-125 rounded-full bg-brand-gold/[0.07] blur-[150px]
        "
      />

      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Let&apos;s Build Together
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            06 / CONNECT
          </span>
        </div>

        {/* Main composition - reduced py */}
        <div className="grid gap-8 py-8 md:py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-12">
          
          {/* Left — Personalized service statement */}
          <div className="relative min-w-0">
            {/* Service reference */}
            <div className="mb-6 flex items-center gap-4">
              <Crosshair size={17} strokeWidth={1} aria-hidden="true" className="text-brand-gold" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                Service {service.id} / {service.title}
              </span>
            </div>

            {/* Main heading - kept large */}
            <h2 className="font-heading text-[clamp(2.8rem,5vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-white">
              <span className="block">{content.headline}</span>
              <span className="mt-2 block text-brand-gold">
                {content.accent}
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
              {content.description}
            </p>

            {/* Direct contact options - reduced margins and heights */}
            <div className="mt-8 max-w-md border-t border-white/15">
              {/* Telephone */}
              <a
                href="tel:+917892822219"
                className="group flex items-center gap-4 border-b border-white/15 py-4"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-brand-gold transition-colors group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-primary">
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-widest text-white/45">Speak With Us</p>
                  <p className="mt-1 font-heading text-base font-medium text-white transition-colors group-hover:text-brand-gold">
                    +91 78928 22219
                  </p>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-brand-gold" />
              </a>

              {/* Email */}
              <a
                href="mailto:info@ayrashelters.com"
                className="group flex items-center gap-4 border-b border-white/15 py-4"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-brand-gold transition-colors group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-primary">
                  <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-widest text-white/45">Write To Us</p>
                  <p className="mt-1 break-all font-heading text-sm font-medium text-white transition-colors group-hover:text-brand-gold md:text-base">
                    info@ayrashelters.com
                  </p>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-brand-gold" />
              </a>
            </div>

            {/* Closing statement - tightened */}
            <div className="mt-6 flex items-center gap-3">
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
              className="pointer-events-none absolute -bottom-3 -right-3 h-[96%] w-[96%] border border-brand-gold/20"
            />

            <div className="relative overflow-hidden rounded-card border border-white/15 bg-white/[0.035]">
              
              {/* Form panel heading - reduced padding */}
              <div className="border-b border-white/15 px-5 py-4 md:px-6 md:py-5">
                <div className="mb-2 flex items-center justify-between gap-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                    Personalized Enquiry
                  </p>
                  <span className="font-mono text-[10px] text-white/40">
                    REF. {service.id}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-medium tracking-tight text-white md:text-2xl">
                  Start your conversation.
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  Tell us a little about what you have in mind.
                </p>
              </div>

              {/* Service-specific form - reduced padding */}
              <div className="p-4 md:p-5">
                <ServiceEnquiryForm key={service.slug} service={service} />
              </div>
            </div>
          </div>
        </div>

        {/* Closing brand strip - tightened */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/15 py-4">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />
            <span className="font-heading text-xs font-medium tracking-widest text-white md:text-sm">
              AYRA SHELTERS
            </span>
          </div>
          <p className="font-heading text-xs font-medium text-brand-gold md:text-sm">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}