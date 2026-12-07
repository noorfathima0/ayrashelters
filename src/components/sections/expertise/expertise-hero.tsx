import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { services } from "@/data/services";

export function ExpertiseHero() {
  return (
    /* Fixed navbar overlap with pt-28 md:pt-32 */
    <section className="relative isolate overflow-hidden bg-background pb-12 pt-28 md:pb-16 md:pt-32">
      <Container>
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Our Expertise
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / WHAT WE DO
          </span>
        </div>

        {/* Main hero composition */}
        <div className="grid items-center gap-10 py-8 md:py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-16">
          
          {/* Left editorial content */}
          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-accent-dark" />
              <p className="text-eyebrow text-accent-dark">
                Built around possibilities
              </p>
            </div>

            {/* Kept the large text exactly as it was */}
            <h1
              className="
                font-heading
                text-[clamp(2.75rem,5vw,5.5rem)]
                font-semibold leading-[1.05]
                tracking-[-0.055em]
              "
            >
              Expertise that turns
              <span className="block text-accent-dark">
                possibilities
              </span>
              <span className="block">
                into reality.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-secondary md:text-base">
              From construction and property development
              to interiors, documentation and investment
              guidance, our capabilities bring together
              the expertise needed to move your vision
              forward.
            </p>

            {/* Explore CTA - reduced height */}
            <a
              href="#expertise-directory"
              className="
                group mt-7 inline-flex min-h-12
                items-center justify-center gap-5
                rounded-button bg-primary
                px-6 py-3 text-sm font-medium
                text-white transition-colors
                hover:bg-primary/85
              "
            >
              Explore Our Expertise
              <ArrowDownRight
                size={18}
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-1
                  motion-safe:group-hover:translate-y-1
                "
              />
            </a>

            {/* Small editorial annotation */}
            <div className="mt-8 flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-accent-dark" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-secondary">
                Different disciplines. One direction.
              </span>
            </div>
          </div>

          {/* Right architectural composition */}
          <div className="relative isolate pb-12 pl-8 sm:pb-16 sm:pl-16 lg:pl-20">
            
            {/* Decorative blueprint grid */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                bottom-0 left-0 top-8 -z-10
                w-[85%] opacity-40
                bg-[linear-gradient(to_right,#A1845C20_1px,transparent_1px),linear-gradient(to_bottom,#A1845C20_1px,transparent_1px)]
                bg-size-[30px_30px]
              "
            />

            {/* Main architectural image - changed from aspect-4/5 to a wider ratio on desktop */}
            <div className="group relative isolate aspect-4/5 overflow-hidden rounded-card bg-primary sm:aspect-square lg:aspect-4/5">
              <Image
                src="/images/expertise/hero-main.png"
                alt="Contemporary architectural structure"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="
                  object-cover
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                "
              />

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  bg-linear-to-t
                  from-black/50 via-transparent
                  to-black/10
                "
              />

              {/* Architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 border border-white/25"
              />

              {/* Image annotation */}
              <div className="absolute right-8 top-8 text-right text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Ayra Expertise
                </p>
                <p className="mt-2 font-heading text-2xl font-medium">
                  / 01
                </p>
              </div>

              <div className="absolute bottom-8 right-8 text-right text-white">
                <p className="text-[10px] uppercase tracking-widest text-white/80">
                  Architectural illustration
                </p>
              </div>
            </div>

            {/* Overlapping architectural detail */}
            <div className="absolute bottom-0 left-0 z-10 w-[45%] max-w-56 bg-background p-2 sm:p-3">
              <div className="group relative aspect-square overflow-hidden bg-primary">
                <Image
                  src="/images/expertise/hero-detail.png"
                  alt="Architectural planning and structural details"
                  fill
                  sizes="(max-width: 640px) 40vw, 224px"
                  className="
                    object-cover
                    transition-transform duration-700
                    motion-safe:group-hover:scale-105
                  "
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/15"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <span className="text-[9px] uppercase tracking-wider text-secondary">
                  Detail & Precision
                </span>
                <span className="text-[10px] text-accent-dark">
                  02
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom expertise strip - reduced padding */}
        <div className="grid border-y border-border sm:grid-cols-3">
          <div className="flex items-center gap-5 border-b border-border py-5 sm:border-b-0 sm:border-r sm:pr-6">
            <span className="font-heading text-4xl font-semibold tracking-tighter text-accent-dark">
              {String(services.length).padStart(2, "0")}
            </span>
            <div>
              <p className="font-heading text-base font-semibold">
                Business verticals
              </p>
              <p className="mt-1 text-xs text-secondary">
                Diverse capabilities
              </p>
            </div>
          </div>

          <div className="border-b border-border py-5 sm:border-b-0 sm:border-r sm:px-7">
            <p className="font-heading text-lg font-semibold tracking-tight">
              Connected Expertise
            </p>
            <p className="mt-1 text-xs leading-relaxed text-secondary">
              Complementary property solutions
            </p>
          </div>

          <div className="py-5 sm:pl-7">
            <p className="font-heading text-lg font-semibold tracking-tight">
              Quality-focused Execution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-secondary">
              A system-driven approach
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}