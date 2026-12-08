
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowLeft,
  Crosshair,
  Compass,
  Layers3,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/ui/container";

const destinations = [
  {
    id: "01",
    title: "Discover Ayra",
    description: "Understand who we are.",
    href: "/discover",
    icon: Compass,
  },
  {
    id: "02",
    title: "Our Expertise",
    description: "Explore what we can create.",
    href: "/expertise",
    icon: Layers3,
  },
  {
    id: "03",
    title: "Let's Connect",
    description: "Start a conversation.",
    href: "/contact",
    icon: MessageCircle,
  },
];

export default function NotFound() {
  return (
    <main className="relative isolate min-h-[85svh] overflow-hidden bg-primary text-white">

      {/* Architectural background grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-size-[70px_70px]"
      />

      {/* Ambient glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[600px] max-w-full -translate-x-1/2 rounded-full bg-brand-gold/5 blur-[120px]"
      />

      <Container>

        {/* Error identification */}

        <div className="flex items-center justify-between gap-4 border-b border-white/15 py-6 md:py-8">

          <div className="flex items-center gap-3">

            <span className="size-2 shrink-0 bg-brand-gold" />

            <span className="text-eyebrow text-brand-gold">
              Navigation Exception
            </span>

          </div>

          <span className="shrink-0 font-mono text-[10px] tracking-widest text-white/50 sm:text-xs">
            ERROR / 404
          </span>

        </div>

        {/* Main error experience */}

        <div className="relative flex flex-col items-center py-12 text-center md:py-20">

          {/* Decorative coordinates */}

          <div
            aria-hidden="true"
            className="absolute left-0 top-1/2 hidden -translate-y-1/2 text-left lg:block"
          >

            <p className="font-mono text-[10px] tracking-widest text-brand-gold/50">
              STATUS / 404
            </p>

            <p className="mt-2 font-mono text-[10px] tracking-widest text-white/25">
              ROUTE / UNKNOWN
            </p>

          </div>

          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-right lg:block"
          >

            <p className="font-mono text-[10px] tracking-widest text-brand-gold/50">
              DESTINATION
            </p>

            <p className="mt-2 font-mono text-[10px] tracking-widest text-white/25">
              NOT FOUND
            </p>

          </div>

          {/* Animated reference marker */}

          <div className="error-page-enter flex size-12 items-center justify-center rounded-full border border-brand-gold/30">

            <Crosshair
              size={24}
              strokeWidth={1.2}
              aria-hidden="true"
              className="error-crosshair text-brand-gold"
            />

          </div>

          {/* Oversized error code */}

          <div
            aria-hidden="true"
            className="error-page-enter error-page-delay-1 relative mt-5"
          >

            <div className="error-outline-number select-none font-heading text-[clamp(8rem,24vw,22rem)] font-semibold leading-none tracking-[-0.08em]">

              404

            </div>

            <span className="absolute left-0 top-0 size-3 border-l border-t border-brand-gold/60" />

            <span className="absolute right-0 top-0 size-3 border-r border-t border-brand-gold/60" />

            <span className="absolute bottom-0 left-0 size-3 border-b border-l border-brand-gold/60" />

            <span className="absolute bottom-0 right-0 size-3 border-b border-r border-brand-gold/60" />

          </div>

          {/* Main message */}

          <div className="error-page-enter error-page-delay-2 mt-8">

            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-brand-gold">

              Page Not Found

            </p>

            <h1 className="font-heading text-[clamp(2.5rem,6vw,6rem)] font-semibold leading-tight tracking-[-0.055em]">

              Beyond the blueprint.

            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/60 md:text-base">

              This destination isn&apos;t part of our
              current plan. But there are still
              possibilities ahead.

            </p>

          </div>

          {/* Main navigation CTA */}

          <div className="error-page-enter error-page-delay-3 mt-9">

            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-4 rounded-button bg-brand-gold px-7 py-4 text-sm font-medium text-primary transition-colors hover:bg-white"
            >

              <ArrowLeft
                size={18}
                strokeWidth={1.6}
                className="transition-transform motion-safe:group-hover:-translate-x-1"
              />

              Return to Homepage

              <ArrowUpRight size={18} />

            </Link>

          </div>

        </div>

        {/* Alternative destinations */}

        <div className="border-t border-white/15 pb-12 pt-8 md:pb-16">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <p className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">

              Explore Another Direction

            </p>

            <span className="font-mono text-[10px] tracking-widest text-white/40">

              03 / ALTERNATIVE ROUTES

            </span>

          </div>

          <div className="grid border border-white/15 md:grid-cols-3">

            {destinations.map(
              (destination, index) => {
                const Icon = destination.icon;

                return (
                  <Link
                    key={destination.id}
                    href={destination.href}
                    className={`
                      group flex min-w-0 flex-col
                      p-6 transition-colors
                      duration-300 hover:bg-white/5
                      md:p-8
                      ${
                        index > 0
                          ? "border-t border-white/15 md:border-l md:border-t-0"
                          : ""
                      }
                    `}
                  >

                    <div className="flex items-center justify-between">

                      <Icon
                        size={24}
                        strokeWidth={1.3}
                        aria-hidden="true"
                        className="text-brand-gold"
                      />

                      <ArrowUpRight
                        size={19}
                        className="text-white/40 transition-all group-hover:text-brand-gold motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                      />

                    </div>

                    <h2 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">

                      {destination.title}

                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-white/50">

                      {destination.description}

                    </p>

                  </Link>
                );
              }
            )}

          </div>

          {/* Closing identification */}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">

            <span className="text-xs tracking-[0.2em] text-white/50">

              AYRA SHELTERS

            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">

              Building Beyond Boundaries.

            </span>

          </div>

        </div>

      </Container>

    </main>
  );
}
