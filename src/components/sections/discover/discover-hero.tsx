import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export function DiscoverHero() {
  return (
    <section className="overflow-hidden bg-background pb-12 pt-28 md:pb-16 md:pt-32">
      <Container>
        {/* Editorial section label */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" aria-hidden="true" />
            <span className="text-eyebrow text-accent-dark">
              Discover Ayra
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / WHO WE ARE
          </span>
        </div>

        {/* Main editorial heading */}
        <div className="grid gap-8 py-8 md:py-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h1
            className="
              font-heading
              text-[clamp(2.5rem,5vw,5.5rem)]
              font-semibold
              leading-[1.05]
              tracking-[-0.055em]
              text-balance
            "
          >
            More than buildings.
            <span className="block text-accent-dark">
              We build possibilities.
            </span>
          </h1>

          <div className="lg:pb-1">
            <span
              className="mb-4 block h-px w-12 bg-accent-dark"
              aria-hidden="true"
            />
            <p className="max-w-md text-sm leading-relaxed text-secondary md:text-base">
              {company.introduction}
            </p>
          </div>
        </div>

        {/* Architectural image */}
        <figure>
          <div
            className="
              relative isolate
              aspect-4/3
              overflow-hidden
              rounded-card bg-primary
              sm:aspect-video
              lg:aspect-[2.8/1]
            "
          >
            <Image
              src="/images/discover/hero.png"
              alt="Contemporary architectural exterior"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            {/* Subtle gradient */}
            <div
              aria-hidden="true"
              className="
                absolute inset-0
                bg-linear-to-t
                from-black/65 via-black/10 to-black/5
              "
            />

            {/* Architectural framing */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-white/15 sm:inset-6 md:inset-8"
            />

            {/* Image caption */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8 md:p-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">
                  Real Estate &amp; Construction
                </p>
                <p className="mt-1.5 font-heading text-base font-semibold leading-tight md:text-xl lg:text-2xl">
                  AYRA SHELTERS
                </p>
              </div>

              <span className="hidden shrink-0 text-xs tracking-widest text-white/60 sm:block">
                / 01
              </span>
            </div>
          </div>

          {/* Editorial image footer */}
          <figcaption className="mt-4 flex flex-col gap-5 border-b border-border pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-secondary">
                {company.tagline}
              </p>
              <p className="mt-1 text-xs text-secondary/80">
                Architectural illustration
              </p>
            </div>

            <a
              href="#our-story"
              className="
                group inline-flex min-h-11 w-fit
                items-center gap-3
                text-sm font-semibold
                text-primary
                underline-offset-4
                transition-colors
                hover:text-accent-dark
                focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-dark
              "
            >
              Get to know us
              <ArrowDownRight
                size={18}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                  motion-safe:group-hover:translate-y-1
                "
              />
            </a>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}