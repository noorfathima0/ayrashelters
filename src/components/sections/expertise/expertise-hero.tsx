import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { services } from "@/data/services";

export function ExpertiseHero() {
  return (
    // ✅ Reduced top padding drastically to pull the section closer to the navbar
    <section className="relative isolate overflow-hidden bg-background pb-10 pt-20 md:pb-14 md:pt-24 lg:pt-20 xl:pt-24">
      <Container>
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Our Expertise
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / WHAT WE DO
          </span>
        </div>

        {/* Main hero composition */}
        <div className="grid items-center gap-8 py-6 md:gap-10 md:py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-8">
          
          {/* Left editorial content */}
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
              <span className="h-px w-8 bg-accent-dark sm:w-10" />
              <p className="text-eyebrow text-accent-dark">
                Built around possibilities
              </p>
            </div>

            {/* Kept the large heading */}
            <h1 className="font-heading text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-balance">
              Expertise that turns
              <span className="block text-accent-dark">
                possibilities
              </span>
              <span className="block">
                into reality.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-secondary sm:mt-5 sm:text-[15px]">
              From construction and property development to interiors, documentation and investment
              guidance, our capabilities bring together the expertise needed to move your vision forward.
            </p>

            {/* Explore CTA */}
            <a
              href="#expertise-directory"
              className="group mt-5 inline-flex min-h-10 items-center justify-center gap-3 rounded-button bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/85 sm:mt-6 sm:min-h-11 sm:px-6 sm:py-3"
            >
              Explore Our Expertise
              <ArrowDownRight
                size={17}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
              />
            </a>

            {/* Small editorial annotation */}
            <div className="mt-6 flex items-center gap-3 sm:mt-8">
              <span className="size-1.5 shrink-0 rounded-full bg-accent-dark" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-secondary">
                Different disciplines. One direction.
              </span>
            </div>
          </div>

          {/* Right architectural composition */}
          <div className="relative isolate pb-10 pl-6 sm:pb-12 sm:pl-12 lg:pl-16">
            
            {/* Decorative blueprint grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 top-6 -z-10 w-[85%] opacity-40 bg-[linear-gradient(to_right,#A1845C20_1px,transparent_1px),linear-gradient(to_bottom,#A1845C20_1px,transparent_1px)] bg-[length:30px_30px]"
            />

            {/* ✅ Restored the taller aspect-4/5 image */}
            <div className="group relative isolate aspect-4/5 overflow-hidden rounded-card bg-primary sm:aspect-square lg:aspect-4/5">
              <Image
                src="/images/expertise/hero-main.webp"
                alt="Contemporary architectural structure"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10"
              />

              {/* Architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-white/25 sm:inset-5"
              />

              {/* Image annotation */}
              <div className="absolute right-5 top-5 text-right text-white sm:right-6 sm:top-6">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                  Ayra Expertise
                </p>
                <p className="mt-1 font-heading text-lg font-medium sm:text-xl">
                  / 01
                </p>
              </div>

              <div className="absolute bottom-5 right-5 text-right text-white sm:bottom-6 sm:right-6">
                <p className="text-[9px] uppercase tracking-widest text-white/80 sm:text-[10px]">
                  Architectural illustration
                </p>
              </div>
            </div>

            {/* Overlapping architectural detail */}
            <div className="absolute bottom-0 left-0 z-10 w-[40%] max-w-[180px] bg-background p-1.5 sm:p-2">
              <div className="group relative aspect-square overflow-hidden bg-primary">
                <Image
                  src="/images/expertise/hero-detail.webp"
                  alt="Architectural planning and structural details"
                  fill
                  sizes="(max-width: 640px) 40vw, 180px"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15" />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1.5">
                <span className="text-[8px] uppercase tracking-wider text-secondary sm:text-[9px]">
                  Detail & Precision
                </span>
                <span className="text-[9px] text-accent-dark sm:text-[10px]">
                  02
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom expertise strip */}
        <div className="grid border-y border-border sm:grid-cols-3">
          <div className="flex items-center gap-4 border-b border-border py-4 sm:border-b-0 sm:border-r sm:pr-6">
            <span className="font-heading text-3xl font-semibold tracking-tighter text-accent-dark sm:text-4xl">
              {String(services.length).padStart(2, "0")}
            </span>
            <div>
              <p className="font-heading text-sm font-semibold sm:text-base">
                Business verticals
              </p>
              <p className="mt-0.5 text-[11px] text-secondary sm:mt-1 sm:text-xs">
                Diverse capabilities
              </p>
            </div>
          </div>

          <div className="border-b border-border py-4 sm:border-b-0 sm:border-r sm:px-6">
            <p className="font-heading text-base font-semibold tracking-tight sm:text-lg">
              Connected Expertise
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-secondary sm:mt-1 sm:text-xs">
              Complementary property solutions
            </p>
          </div>

          <div className="py-4 sm:pl-6">
            <p className="font-heading text-base font-semibold tracking-tight sm:text-lg">
              Quality-focused Execution
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-secondary sm:mt-1 sm:text-xs">
              A system-driven approach
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}