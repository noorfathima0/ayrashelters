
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
      className="relative isolate overflow-hidden"
    >

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/5 blur-[120px]"
      />

      {/* Decorative concentric circles */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >

        <div className="absolute size-[min(70vw,900px)] rounded-full border border-white/4" />

        <div className="absolute size-[min(55vw,700px)] rounded-full border border-white/4" />

        <div className="absolute size-[min(40vw,500px)] rounded-full border border-brand-gold/5" />

      </div>

      <Container>

        {/* Section identification */}

        <div className="flex items-center justify-between gap-4 border-y border-white/15 py-5">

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

        <div className="relative flex flex-col items-center px-2 py-16 text-center md:py-24 lg:py-28">

          <div className="mb-8 flex items-center gap-4">

            <span className="h-px w-8 bg-brand-gold/60" />

            <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">

              Your vision starts here

            </span>

            <span className="h-px w-8 bg-brand-gold/60" />

          </div>

          <h2 className="max-w-6xl font-heading text-[clamp(2.7rem,6.5vw,7.5rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-white">

            Every possibility

            <span className="block text-brand-gold">

              begins somewhere.

            </span>

          </h2>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">

            Let yours begin with a conversation.

          </p>

          {/* Circular primary CTA */}

          <Link
            href="/contact"
            className="group mt-10 flex flex-col items-center gap-5 md:mt-12"
          >

            <div className="method-cta-orbit relative flex size-28 items-center justify-center rounded-full border border-brand-gold/30 transition-colors duration-500 group-hover:border-brand-gold md:size-36">

              <div className="absolute inset-2 rounded-full border border-brand-gold/20 transition-all duration-500 group-hover:inset-0 group-hover:opacity-0" />

              <div className="flex size-20 items-center justify-center rounded-full bg-brand-gold text-primary transition-transform duration-500 group-hover:scale-110 md:size-24">

                <ArrowUpRight
                  size={42}
                  strokeWidth={1.2}
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:rotate-12"
                />

              </div>

            </div>

            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors group-hover:text-brand-gold">

              Start a Conversation

            </span>

          </Link>

          {/* Secondary CTA */}

          <a
            href={`https://wa.me/918778785266?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-brand-gold"
          >

            <MessageCircle
              size={16}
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

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6">

          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/65">

            Ayra Shelters

          </span>

          <span className="text-xs text-brand-gold">

            Building Beyond Boundaries.

          </span>

        </div>

      </Container>

    </Section>
  );
}
