
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function OurStory() {
  return (
    <Section
      id="our-story"
      className="scroll-mt-24 overflow-hidden bg-background"
    >
      <Container>
        {/* Section label */}

        <div className="mb-6 flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Our Story
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / OUR FOUNDATION
          </span>
        </div>

        {/* Main layout */}

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-24">

          {/* Architectural image */}

          <div className="relative pb-12 pr-5 md:pr-10">

            <div className="relative aspect-4/5 overflow-hidden rounded-card bg-#E7E3DC">
              <Image
                src="/images/discover/our-story.png"
                alt="Architectural structure and construction details"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 border border-white/25"
              />
            </div>

            {/* Overlapping statement panel */}

            <div className="absolute bottom-0 right-0 w-[80%] max-w-sm bg-[#171A19] p-6 text-white md:p-9">

              <span className="mb-5 block h-px w-10 bg-brand-gold" />

              <p className="font-heading text-xl font-medium leading-snug tracking-tight md:text-3xl">
                Every meaningful space begins
                with a clear vision.
              </p>

              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                The Ayra Perspective
              </p>

            </div>
          </div>

          {/* Editorial content */}

          <div>
            <p className="text-eyebrow text-accent-dark">
              Built on purpose
            </p>

            <h2 className="mt-5 heading-section">
              Creating spaces.
              <span className="block text-accent-dark">
                Shaping possibilities.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-body leading-relaxed text-secondary">

              <p>
                At Ayra Shelters, we see real estate
                as more than land and buildings.
                It is an opportunity to create spaces
                that respond to people&apos;s needs,
                ambitions and aspirations.
              </p>

              <p>
                Our approach brings together
                construction, property development
                and real estate expertise, with
                quality and systematic execution
                at the centre of what we do.
              </p>

              <p>
                From developing new spaces to
                transforming existing properties,
                we focus on understanding each
                requirement and delivering
                thoughtful solutions.
              </p>

            </div>

            {/* Brand statement */}

            <div className="mt-8 border-l-2 border-accent-dark pl-5">

              <p className="font-heading text-lg font-medium leading-relaxed md:text-xl">
                Thoughtful planning.
                <br />
                Purposeful execution.
                <br />
                Meaningful outcomes.
              </p>

            </div>

            <Link
              href="/our-method"
              className="group mt-9 inline-flex min-h-11 items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-primary"
            >
              Discover Our Approach

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>
      </Container>
    </Section>
  );
}
