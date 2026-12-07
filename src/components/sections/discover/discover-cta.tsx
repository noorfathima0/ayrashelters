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
      className="relative isolate overflow-hidden"
    >
      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[100px_100px]
        "
      />

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2 -z-10
          h-100 w-100
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-brand-gold/5
          blur-[120px]
          md:h-150 md:w-150
        "
      />

      <Container>
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Let&apos;s Build Together
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/50 sm:text-xs">
            06 / CONNECT
          </span>
        </div>

        {/* Main editorial content - aggressively reduced py */}
        <div className="relative mx-auto max-w-5xl py-10 text-center md:py-12 lg:py-16">
          
          {/* Decorative accent */}
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-brand-gold/50 md:w-12" />
            <p className="text-eyebrow text-brand-gold">
              The next chapter
            </p>
            <span className="h-px w-8 bg-brand-gold/50 md:w-12" />
          </div>

          {/* Main heading */}
          <h2 className="font-heading text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[1.05] tracking-[-0.055em]">
            Your vision.
            <span className="block text-brand-gold">
              Our next conversation.
            </span>
          </h2>

          {/* Supporting description - tightened margin */}
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
            Every meaningful project begins with an idea.
            Whether you&apos;re building, transforming or
            exploring new possibilities, let&apos;s take the
            first step together.
          </p>

          {/* CTA buttons - tightened margins and heights */}
          <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="
                group inline-flex min-h-11
                items-center justify-center gap-4
                rounded-button bg-brand-gold
                px-6 py-2.5 text-sm font-semibold
                text-primary transition-colors
                duration-300 hover:bg-white
              "
            >
              Start a Conversation
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1
                "
              />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex min-h-11
                items-center justify-center gap-2.5
                rounded-button border border-white/25
                px-6 py-2.5 text-sm font-medium
                text-white transition-colors
                duration-300 hover:border-brand-gold
                hover:text-brand-gold
              "
            >
              <MessageCircle size={18} aria-hidden="true" />
              Connect on WhatsApp
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1
                "
              />
            </a>
          </div>
        </div>

        {/* Oversized decorative typography - slightly smaller and less spacing above */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden text-center"
        >
          <p
            className="
              whitespace-nowrap font-heading
              text-[clamp(1.75rem,7vw,7rem)]
              font-semibold leading-[0.9]
              tracking-[-0.045em]
              text-transparent
            "
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}
          >
            BUILD BEYOND
          </p>
        </div>

        {/* Closing editorial strip - reduced margin top */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
            Ayra Shelters
          </span>
          <p className="font-heading text-sm font-medium text-brand-gold">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </Section>
  );
}