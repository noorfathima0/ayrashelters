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
    // ✅ Changed min-h to fit content better while keeping a floor
    <main className="relative isolate flex min-h-[85svh] flex-col overflow-hidden bg-primary text-white">

      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[length:70px_70px]"
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[400px] max-w-full -translate-x-1/2 rounded-full bg-brand-gold/5 blur-[100px] sm:size-[600px] sm:blur-[120px]"
      />

      <Container className="flex flex-1 flex-col">
        {/* Error identification */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 py-4 sm:gap-3 sm:py-3">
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
        {/* ✅ Reduced padding from py-12 md:py-20 to py-8 md:py-12 */}
        <div className="relative flex flex-1 flex-col items-center justify-center py-8 text-center md:py-12">
          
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
          <div className="error-page-enter flex size-10 items-center justify-center rounded-full border border-brand-gold/30 sm:size-12">
            <Crosshair
              size={20}
              strokeWidth={1.2}
              aria-hidden="true"
              className="error-crosshair text-brand-gold sm:size-[24px]"
            />
          </div>

          {/* Oversized error code */}
          {/* ✅ Reduced max size from 22rem to 15rem */}
          <div
            aria-hidden="true"
            className="error-page-enter error-page-delay-1 relative mt-3 sm:mt-4"
          >
            <div className="error-outline-number select-none font-heading text-[clamp(6rem,18vw,15rem)] font-semibold leading-none tracking-[-0.08em]">
              404
            </div>
            <span className="absolute left-0 top-0 size-2 border-l border-t border-brand-gold/60 sm:size-3" />
            <span className="absolute right-0 top-0 size-2 border-r border-t border-brand-gold/60 sm:size-3" />
            <span className="absolute bottom-0 left-0 size-2 border-b border-l border-brand-gold/60 sm:size-3" />
            <span className="absolute bottom-0 right-0 size-2 border-b border-r border-brand-gold/60 sm:size-3" />
          </div>

          {/* Main message */}
          <div className="error-page-enter error-page-delay-2 mt-5 sm:mt-6">
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-brand-gold sm:mb-4">
              Page Not Found
            </p>
            <h1 className="font-heading text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-tight tracking-[-0.045em] text-balance">
              Beyond the blueprint.
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/60 sm:mt-4 sm:text-[15px]">
              This destination isn&apos;t part of our current plan. But there are still possibilities ahead.
            </p>
          </div>

          {/* Main navigation CTA */}
          <div className="error-page-enter error-page-delay-3 mt-6 sm:mt-8">
            <Link
              href="/"
              className="group inline-flex min-h-10 items-center justify-center gap-3 rounded-button bg-brand-gold px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-white sm:min-h-12 sm:gap-4 sm:px-7 sm:py-3.5"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.6}
                className="transition-transform motion-safe:group-hover:-translate-x-1 sm:size-[18px]"
              />
              Return to Homepage
            </Link>
          </div>
        </div>

        {/* Alternative destinations */}
        {/* ✅ Reduced padding and adjusted margins */}
        <div className="mt-auto border-t border-white/15 pb-8 pt-6 md:pb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
              Explore Another Direction
            </p>
            <span className="font-mono text-[10px] tracking-widest text-white/40">
              03 / ALTERNATIVE ROUTES
            </span>
          </div>

          <div className="grid border border-white/15 md:grid-cols-3">
            {destinations.map((destination, index) => {
              const Icon = destination.icon;

              return (
                <Link
                  key={destination.id}
                  href={destination.href}
                  className={`
                    group flex min-w-0 flex-col p-4 transition-colors duration-300
                    hover:bg-white/5 sm:p-5 md:p-6
                    ${index > 0 ? "border-t border-white/15 md:border-l md:border-t-0" : ""}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={20}
                      strokeWidth={1.3}
                      aria-hidden="true"
                      className="text-brand-gold sm:size-[24px]"
                    />
                    <ArrowUpRight
                      size={18}
                      className="text-white/40 transition-all group-hover:text-brand-gold motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                    />
                  </div>
                  <h2 className="mt-4 font-heading text-lg font-medium tracking-tight text-white sm:mt-5 sm:text-xl">
                    {destination.title}
                  </h2>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/50 sm:text-sm">
                    {destination.description}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Closing identification */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 sm:mt-8 sm:gap-4 sm:pb-5">
            <span className="text-[11px] tracking-[0.2em] text-white/50 sm:text-xs">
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