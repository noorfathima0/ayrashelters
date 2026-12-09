import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function DiscoverCTA() {
  const whatsappMessage = encodeURIComponent(
    "Hello Ayra Shelters, I would like to discuss my property requirements with your team."
  );

  const whatsappUrl = `https://wa.me/918778785266?text=${whatsappMessage}`;

  return (
    <Section
      id="lets-build-together"
      dark
      className="relative isolate overflow-hidden py-10 md:py-14"
    >
      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-[length:100px_100px]
        "
      />

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute left-1/2 top-1/2 -z-10
          h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2
          rounded-full bg-brand-gold/5 blur-[100px]
          md:h-[400px] md:w-[400px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/15 pb-2.5 sm:mb-5 sm:pb-3">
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

        {/* Main editorial content - aggressively reduced py */}
        <div className="relative mx-auto max-w-4xl py-8 text-center md:py-10 lg:py-12">
          
          {/* Decorative accent */}
          <div className="mb-3 flex items-center justify-center gap-3 sm:mb-4 sm:gap-4">
            <span className="h-px w-6 bg-brand-gold/50 sm:w-10" />
            <p className="text-eyebrow text-brand-gold">
              The next chapter
            </p>
            <span className="h-px w-6 bg-brand-gold/50 sm:w-10" />
          </div>

          {/* Main heading - slightly reduced max size from 5rem to 4.25rem */}
          <h2 className="font-heading text-[clamp(2rem,4.5vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-balance">
            Your vision.
            <span className="block text-brand-gold">
              Our next conversation.
            </span>
          </h2>

          {/* Supporting description - tightened margin */}
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/65 sm:mt-4 sm:text-[15px]">
            Every meaningful project begins with an idea.
            Whether you&apos;re building, transforming or
            exploring new possibilities, let&apos;s take the
            first step together.
          </p>

          {/* CTA buttons - tightened margins and heights */}
          <div className="mt-5 flex flex-col items-stretch justify-center gap-2.5 sm:mt-6 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="
                group inline-flex min-h-10 items-center justify-center gap-2.5
                rounded-button bg-brand-gold px-5 py-2.5 text-sm font-semibold
                text-primary transition-colors duration-300 hover:bg-white
                sm:min-h-11 sm:gap-3 sm:px-6 sm:py-3
              "
            >
              Start a Conversation
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex min-h-10 items-center justify-center gap-2.5
                rounded-button border border-white/25 px-5 py-2.5 text-sm font-medium
                text-white transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold
                sm:min-h-11 sm:gap-3 sm:px-6 sm:py-3
              "
            >
              <MessageCircle size={17} aria-hidden="true" />
              Connect on WhatsApp
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Oversized decorative typography - reduced top spacing and line height */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden text-center"
        >
          <p
            className="
              whitespace-nowrap font-heading
              text-[clamp(1.5rem,6vw,5.5rem)]
              font-semibold leading-[0.85]
              tracking-[-0.045em]
              text-transparent
            "
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}
          >
            BUILD BEYOND
          </p>
        </div>

        {/* Closing editorial strip - reduced margin top */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 sm:mt-5 sm:gap-4 sm:pt-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
            Ayra Shelters
          </span>
          <p className="font-heading text-xs font-medium text-brand-gold sm:text-sm">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}