
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function ExpertiseDirectory() {
  return (
    <Section
      id="expertise-directory"
      className="scroll-mt-24 overflow-hidden bg-background"
    >
      <Container>

        {/* Section label */}

        <div className="mb-12 flex items-center justify-between gap-3 border-b border-border pb-5">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Expertise Directory
            </span>

          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / OUR CAPABILITIES
          </span>

        </div>

        {/* Editorial introduction */}

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">

          <div>

            <p className="mb-5 text-eyebrow text-accent-dark">
              Built around your requirements
            </p>

            <h2 className="heading-section">
              Seven disciplines.

              <span className="block text-accent-dark">
                Endless possibilities.
              </span>

            </h2>

          </div>

          <p className="max-w-md text-body leading-relaxed text-secondary lg:justify-self-end">
            Comprehensive expertise across the property
            lifecycle. Discover the capabilities that
            bring together planning, development,
            execution and opportunity.
          </p>

        </div>

        {/* Quick service navigation */}

        <nav
          aria-label="Jump to an expertise area"
          className="mt-10 flex flex-wrap gap-2 border-y border-border py-5"
        >

          {services.map((service, index) => (

            <a
              key={service.id}
              href={`#service-${service.slug}`}
              className="
                inline-flex min-h-10 items-center gap-2
                rounded-button border border-border
                px-4 py-2 text-xs font-medium
                text-secondary transition-colors
                hover:border-primary hover:bg-primary
                hover:text-white
              "
            >

              <span className="text-[10px] opacity-70">
                {String(index + 1).padStart(2, "0")}
              </span>

              {service.title}

            </a>

          ))}

        </nav>

        {/* Alternating service showcases */}

        <div className="mt-6">

          {services.map((service, index) => {

            const isReversed = index % 2 !== 0;

            const serviceNumber = String(
              index + 1
            ).padStart(2, "0");

            const offerings = service.subServices;
            
            return (

              <article
                key={service.id}
                id={`service-${service.slug}`}
                className="
                  scroll-mt-28 border-b border-border
                  py-14 md:py-20 lg:py-24
                "
              >

                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">

                  {/* Service photography */}

                  <div
                    className={cn(
                      "group relative min-w-0",
                      isReversed && "lg:order-2"
                    )}
                  >

                    <figure>

                      <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-primary">

                        <Image
                          src={service.image}
                          alt={`${service.title} illustration`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="
                            object-cover
                            transition-transform
                            duration-700 ease-out
                            motion-safe:group-hover:scale-105
                          "
                        />

                        {/* Image gradient */}

                        <div
                          aria-hidden="true"
                          className="
                            absolute inset-0
                            bg-linear-to-t
                            from-black/60
                            via-transparent
                            to-black/10
                          "
                        />

                        {/* Architectural frame */}

                        <div
                          aria-hidden="true"
                          className="
                            pointer-events-none
                            absolute inset-5
                            border border-white/25
                            transition-colors duration-500
                            group-hover:border-white/50
                          "
                        />

                        {/* Image annotation */}

                        <div className="absolute bottom-8 left-8 text-white">

                          <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">
                            Ayra Expertise
                          </p>

                          <p className="mt-2 font-heading text-5xl font-medium tracking-tighter">

                            {serviceNumber}

                            <span className="text-brand-gold">
                              .
                            </span>

                          </p>

                        </div>

                        <div className="absolute right-8 top-8">

                          <span className="text-[10px] tracking-widest text-white/80">
                            / {String(services.length).padStart(2, "0")}
                          </span>

                        </div>

                      </div>

                      {/* Editorial image caption */}

                      <figcaption className="mt-4 flex items-center justify-between gap-3 border-b border-border pb-4">

                        <span className="text-[10px] uppercase tracking-widest text-secondary">
                          {service.title}
                        </span>

                        <span className="text-[10px] uppercase tracking-widest text-accent-dark">
                          Illustrative image
                        </span>

                      </figcaption>

                    </figure>

                  </div>

                  {/* Service content */}

                  <div
                    className={cn(
                      "relative isolate min-w-0",
                      isReversed && "lg:order-1"
                    )}
                  >

                    {/* Decorative oversized number */}

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        -right-2 -top-12 -z-10
                        select-none font-heading
                        text-[9rem] font-semibold
                        leading-none text-transparent
                        md:text-[12rem]
                      "
                      style={{
                        WebkitTextStroke:
                          "1px rgba(161,132,92,0.14)",
                      }}
                    >
                      {serviceNumber}
                    </span>

                    {/* Service label */}

                    <div className="flex items-center gap-3">

                      <span className="h-px w-8 bg-accent-dark" />

                      <p className="text-eyebrow text-accent-dark">
                        {serviceNumber} / Area of expertise
                      </p>

                    </div>

                    {/* Service heading */}

                    <h3
                      className="
                        mt-5 font-heading
                        text-[clamp(2rem,3.5vw,3.75rem)]
                        font-semibold leading-[1.1]
                        tracking-[-0.045em]
                      "
                    >

                      {service.title}

                      <span className="text-accent-dark">
                        .
                      </span>

                    </h3>

                    {/* Service description */}

                    <p className="mt-6 max-w-lg text-body leading-relaxed text-secondary">
                      {service.description}
                    </p>

                    {/* Key service offerings */}

                    {offerings.length > 0 && (

                      <div className="mt-8">

                        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dark">
                          What we offer
                        </p>

                        <ul className="grid border-t border-border sm:grid-cols-2">

                          {offerings.map((offering) => (

                            <li
                              key={offering}
                              className="
                                flex items-start gap-3
                                border-b border-border
                                py-4 pr-4
                              "
                            >

                              <Plus
                                size={15}
                                aria-hidden="true"
                                className="mt-0.5 shrink-0 text-accent-dark"
                              />

                              <span className="text-sm leading-relaxed text-secondary">
                                {offering}
                              </span>

                            </li>

                          ))}

                        </ul>

                      </div>

                    )}

                    {/* Service page CTA */}

                    <Link
                      href={`/expertise/${service.slug}`}
                      className="
                        group mt-9 inline-flex
                        min-h-12 items-center gap-6
                        rounded-button bg-primary
                        px-6 py-3 text-sm font-medium
                        text-white transition-colors
                        hover:bg-primary/85
                      "
                    >

                      Explore Service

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

                  </div>

                </div>

              </article>

            );

          })}

        </div>

        {/* Closing editorial statement */}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              Expertise without boundaries
            </span>

          </div>

          <p className="font-heading text-xl font-medium tracking-tight text-accent-dark">
            Different disciplines. One shared purpose.
          </p>

        </div>

      </Container>
    </Section>
  );
}
