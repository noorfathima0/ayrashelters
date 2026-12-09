import { ArrowUpRight, Phone, Mail, MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function LetsBuildTogether() {
  return (
    <Section
      id="lets-build-together"
      className="relative isolate overflow-hidden bg-secondary/15 py-10 md:py-14"
    >
      {/* Architectural grid — dark lines on light bg */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.05]
          bg-[linear-gradient(to_right,var(--color-primary,#171A19)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-primary,#171A19)_1px,transparent_1px)]
          bg-[length:80px_80px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-primary/15 pb-2.5 sm:mb-5 sm:pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Let&apos;s Build Together
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            07 / CONNECT
          </span>
        </div>

        {/* Main layout */}
        <div className="grid gap-5 md:gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-9 xl:gap-11">
          {/* Left editorial content */}
          <div className="min-w-0">
            <p className="text-eyebrow text-accent-dark">
              Your vision. Our expertise.
            </p>

            <h2 className="mt-3 font-heading text-[clamp(1.75rem,3.8vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-primary sm:mt-4 xl:mt-5">
              Great things
              <span className="block">begin with a</span>
              <span className="block text-accent-dark">conversation.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-secondary sm:mt-4 xl:mt-5">
              Whether you&apos;re planning a new development, transforming an
              existing space or exploring property opportunities, we&apos;re
              ready to understand your vision.
            </p>

            {/* Direct contact options */}
            <div className="mt-5 max-w-lg border-t border-primary/15 sm:mt-6 xl:mt-8">
              <a
                href="tel:+917892822219"
                className="group flex items-center gap-3 border-b border-primary/15 py-2.5 transition-colors hover:text-accent-dark sm:gap-4 sm:py-3"
              >
                <Phone size={18} className="shrink-0 text-accent-dark" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-secondary sm:text-xs">Give us a call</p>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    +91 78928 22219
                  </p>
                </div>
                <ArrowUpRight size={17} className="shrink-0 text-secondary" />
              </a>

              <a
                href="mailto:info@ayrashelters.com"
                className="group flex items-center gap-3 border-b border-primary/15 py-2.5 transition-colors hover:text-accent-dark sm:gap-4 sm:py-3"
              >
                <Mail size={18} className="shrink-0 text-accent-dark" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-secondary sm:text-xs">Write to us</p>
                  <p className="mt-0.5 break-all text-sm font-medium text-primary">
                    info@ayrashelters.com
                  </p>
                </div>
                <ArrowUpRight size={17} className="shrink-0 text-secondary" />
              </a>

              <a
                href="https://wa.me/918778785266"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border-b border-primary/15 py-2.5 transition-colors hover:text-accent-dark sm:gap-4 sm:py-3"
              >
                <MessageCircle size={18} className="shrink-0 text-accent-dark" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-secondary sm:text-xs">Chat with us</p>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    +91 87787 85266
                  </p>
                </div>
                <ArrowUpRight size={17} className="shrink-0 text-secondary" />
              </a>
            </div>
          </div>

          {/* Right enquiry panel */}
          <div className="relative min-w-0 rounded-card border border-primary/15 bg-white/60 p-4 backdrop-blur-sm sm:p-5 lg:p-5 xl:p-6">
            <span
              aria-hidden="true"
              className="absolute -left-px -top-px size-4 border-l border-t border-accent-dark sm:size-5"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px size-4 border-b border-r border-accent-dark sm:size-5"
            />

            <p className="text-eyebrow text-accent-dark">Start here</p>

            <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-primary sm:text-2xl">
              Tell us your vision.
            </h3>

            <p className="mb-4 mt-1.5 text-sm leading-relaxed text-secondary sm:mb-5 sm:mt-2">
              Share a few details about what you have in mind, and let&apos;s
              explore the possibilities.
            </p>

            <EnquiryForm />
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-3.5 sm:mt-6 sm:pt-4 lg:mt-8">
          <p className="text-[10px] uppercase tracking-[0.2em] text-secondary sm:text-xs">
            Ayra Shelters
          </p>

          <p className="font-heading text-xs font-medium text-accent-dark sm:text-sm">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}