import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { company } from "@/data/company";

export function CoreValues() {
  return (
    <Section
      id="core-values"
      className="overflow-hidden bg-background"
    >
      <Container>
        {/* Section label */}
        <div className="mb-8 flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              What Defines Us
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            04 / OUR PRINCIPLES
          </span>
        </div>

        {/* Main layout */}
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          
          {/* Left editorial introduction */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-eyebrow text-accent-dark">
              Beyond the blueprint
            </p>

            <h2 className="mt-4 font-heading text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
              Principles that shape
              <span className="block text-accent-dark">
                everything we do.
              </span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-secondary md:text-base">
              Our values guide how we think, how we
              work and how we approach every
              opportunity. They form the foundation
              of the Ayra experience.
            </p>

            {/* Decorative brand detail */}
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-accent-dark" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
                The Ayra DNA
              </span>
            </div>
          </div>

          {/* Right architectural grid */}
          <div className="grid border-l border-t border-border sm:grid-cols-2">
            {company.values.map((value) => (
              <article
                key={value.id}
                className="
                  group relative isolate
                  flex min-h-220px flex-col
                  overflow-hidden
                  border-b border-r border-border
                  p-6 transition-colors duration-300
                  hover:bg-#E7E3DC
                  md:min-h-260px md:p-8
                "
              >
                {/* Top details */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.15em] text-accent-dark">
                    / {value.id}
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="
                      text-accent-dark opacity-60
                      transition-all duration-300
                      group-hover:opacity-100
                      motion-safe:group-hover:-translate-y-1
                      motion-safe:group-hover:translate-x-1
                    "
                  />
                </div>

                {/* Oversized background number */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -bottom-4 -right-2 -z-10
                    select-none font-heading
                    text-[8rem] font-semibold
                    leading-none text-transparent
                    transition-transform duration-500
                    motion-safe:group-hover:-translate-y-2
                  "
                  style={{ WebkitTextStroke: "1px rgba(161,132,92,0.15)" }}
                >
                  {value.id}
                </span>

                {/* Value content */}
                <div className="mt-auto pt-8">
                  <span className="mb-4 block h-px w-8 bg-accent-dark transition-all duration-300 group-hover:w-12" />
                  
                  <h3 className="font-heading text-xl font-semibold leading-tight tracking-[-0.035em] md:text-2xl">
                    {value.title}
                  </h3>
                  
                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {value.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Closing editorial strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
            Principles into practice
          </span>
          <p className="font-heading text-sm font-medium text-accent-dark md:text-base">
            Defined by values. Driven by purpose.
          </p>
        </div>
        
      </Container>
    </Section>
  );
}