import Link from "next/link";

import {
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

const whatsappMessage = encodeURIComponent(
  "Hello Ayra Shelters, I would like to discuss my vision and understand how your team can help me."
);

export function MethodCTA() {
  return (
    <Section
      id="your-vision"
      dark
      // ✅ Override default section padding
      className="relative isolate overflow-hidden py-10 md:py-14"
    >

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/5 blur-[100px] sm:size-[400px] md:blur-[120px]"
      />

      {/* Decorative concentric circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute size-[min(70vw,900px)] rounded-full border border-white/5" />
        <div className="absolute size-[min(55vw,700px)] rounded-full border border-white/5" />
        <div className="absolute size-[min(40vw,500px)] rounded-full border border-brand-gold/10" />
      </div>

      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-white/15 py-3 sm:gap-4 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              The Next Step
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            04 / CONNECT
          </span>
        </div>

        {/* Main invitation */}
        {/* ✅ Drastically reduced py from py-16 md:py-24 lg:py-28 down to py-10 md:py-16 */}
        <div className="relative flex flex-col items-center px-2 py-10 text-center md:py-16">
          
          <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
            <span className="h-px w-6 bg-brand-gold/60 sm:w-8" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
              Your vision starts here
            </span>
            <span className="h-px w-6 bg-brand-gold/60 sm:w-8" />
          </div>

          {/* ✅ Reduced heading clamp max from 7.5rem to 5.5rem */}
          <h2 className="max-w-6xl font-heading text-[clamp(2.25rem,5vw,5.5rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-white text-balance">
            Every possibility
            <span className="block text-brand-gold">
              begins somewhere.
            </span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/65 sm:mt-5 sm:text-base">
            Let yours begin with a conversation.
          </p>

          {/* Circular primary CTA */}
          <Link
            href="/contact"
            className="group mt-8 flex flex-col items-center gap-4 sm:mt-10"
          >
            <div className="method-cta-orbit relative flex size-24 items-center justify-center rounded-full border border-brand-gold/30 transition-colors duration-500 group-hover:border-brand-gold sm:size-32">
              <div className="absolute inset-2 rounded-full border border-brand-gold/20 transition-all duration-500 group-hover:inset-0 group-hover:opacity-0" />
              <div className="flex size-16 items-center justify-center rounded-full bg-brand-gold text-primary transition-transform duration-500 group-hover:scale-110 sm:size-20">
                <ArrowUpRight
                  size={32}
                  strokeWidth={1.2}
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:rotate-12 sm:size-40"
                />
              </div>
            </div>

            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors group-hover:text-brand-gold sm:text-xs">
              Start a Conversation
            </span>
          </Link>

          {/* Secondary CTA */}
          <a
            href={`https://wa.me/918778785266?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center gap-2 text-[13px] text-white/50 transition-colors hover:text-brand-gold sm:mt-6 sm:text-sm"
          >
            <MessageCircle
              size={15}
              strokeWidth={1.4}
              aria-hidden="true"
            />
            Prefer WhatsApp?
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

        </div>

        {/* Closing brand strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-4 sm:gap-4 sm:py-5">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/65 sm:text-xs">
            Ayra Shelters
          </span>
          <span className="text-[11px] text-brand-gold sm:text-xs">
            Building Beyond Boundaries.
          </span>
        </div>

      </Container>
    </Section>
  );
}