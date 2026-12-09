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
      // ✅ Override default massive padding
      className="scroll-mt-20 overflow-hidden bg-background py-10 md:py-14"
    >
      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3 sm:mb-6 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Expertise Directory
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / OUR CAPABILITIES
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div>
            <p className="mb-3 text-eyebrow text-accent-dark sm:mb-4">
              Built around your requirements
            </p>
            <h2 className="heading-section">
              Seven disciplines.
              <span className="block text-accent-dark">
                Endless possibilities.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-secondary sm:text-base md:justify-self-end">
            Comprehensive expertise across the property lifecycle. Discover the capabilities that
            bring together planning, development, execution and opportunity.
          </p>
        </div>

        {/* Quick service navigation */}
        <nav
          aria-label="Jump to an expertise area"
          className="mt-6 flex flex-wrap gap-2 border-y border-border py-4 sm:mt-8"
        >
          {services.map((service, index) => (
            <a
              key={service.id}
              href={`#service-${service.slug}`}
              className="inline-flex min-h-9 items-center gap-2 rounded-button border border-border px-3 py-1.5 text-[11px] font-medium text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:min-h-10 sm:px-4 sm:py-2 sm:text-xs"
            >
              <span className="text-[9px] opacity-70 sm:text-[10px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {service.title}
            </a>
          ))}
        </nav>

        {/* Alternating service showcases */}
        <div className="mt-2 sm:mt-4">
          {services.map((service, index) => {
            const isReversed = index % 2 !== 0;
            const serviceNumber = String(index + 1).padStart(2, "0");
            const offerings = service.subServices;

            return (
              <article
                key={service.id}
                id={`service-${service.slug}`}
                // ✅ Massively reduced article padding
                className="scroll-mt-24 border-b border-border py-8 md:py-12"
              >
                <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
                  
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
                          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                        />

                        {/* Image gradient */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/10"
                        />

                        {/* Architectural frame */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-4 border border-white/25 transition-colors duration-500 group-hover:border-white/50 sm:inset-5"
                        />

                        {/* Image annotation */}
                        <div className="absolute bottom-5 left-5 text-white sm:bottom-6 sm:left-6">
                          <p className="text-[9px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                            Ayra Expertise
                          </p>
                          <p className="mt-1 font-heading text-3xl font-medium tracking-tighter sm:mt-2 sm:text-4xl">
                            {serviceNumber}
                            <span className="text-brand-gold">.</span>
                          </p>
                        </div>

                        <div className="absolute right-5 top-5 sm:right-6 sm:top-6">
                          <span className="text-[9px] tracking-widest text-white/80 sm:text-[10px]">
                            / {String(services.length).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {/* Editorial image caption */}
                      <figcaption className="mt-3 flex items-center justify-between gap-3 border-b border-border pb-3">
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
                    {/* Decorative oversized number - scaled down so it doesn't blow out layout */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-8 -z-10 select-none font-heading text-[6rem] font-semibold leading-none text-transparent md:text-[8rem] lg:text-[10rem]"
                      style={{
                        WebkitTextStroke: "1px rgba(161,132,92,0.14)",
                      }}
                    >
                      {serviceNumber}
                    </span>

                    {/* Service label */}
                    <div className="flex items-center gap-3">
                      <span className="h-px w-6 bg-accent-dark sm:w-8" />
                      <p className="text-eyebrow text-accent-dark">
                        {serviceNumber} / Area of expertise
                      </p>
                    </div>

                    {/* Service heading - Reduced max size */}
                    <h3 className="mt-3 font-heading text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.04em] sm:mt-4">
                      {service.title}
                      <span className="text-accent-dark">.</span>
                    </h3>

                    {/* Service description */}
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-secondary sm:mt-4 sm:text-[15px]">
                      {service.description}
                    </p>

                    {/* Key service offerings */}
                    {offerings.length > 0 && (
                      <div className="mt-5 sm:mt-6">
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dark sm:mb-3">
                          What we offer
                        </p>

                        <ul className="grid border-t border-border sm:grid-cols-2">
                          {offerings.map((offering) => (
                            <li
                              key={offering}
                              className="flex items-start gap-2.5 border-b border-border py-2.5 pr-4 sm:py-3"
                            >
                              <Plus
                                size={14}
                                aria-hidden="true"
                                className="mt-0.5 shrink-0 text-accent-dark"
                              />
                              <span className="text-[13px] leading-relaxed text-secondary sm:text-sm">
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
                      className="group mt-5 inline-flex min-h-10 items-center gap-4 rounded-button bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/85 sm:mt-6 sm:min-h-11 sm:gap-5 sm:px-6 sm:py-3"
                    >
                      Explore Service
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing editorial statement */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              Expertise without boundaries
            </span>
          </div>

          <p className="font-heading text-base font-medium tracking-tight text-accent-dark sm:text-lg">
            Different disciplines. One shared purpose.
          </p>
        </div>
      </Container>
    </Section>
  );
}