import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { company } from "@/data/company";

export function OurPhilosophy() {
  return (
    <Section
      id="our-philosophy"
      dark
      className="relative isolate overflow-hidden"
    >
      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[100px_100px]
        "
      />

      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/15 pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Our Philosophy
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / WHAT DRIVES US
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="font-heading text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
            Purpose beyond
            <span className="block text-brand-gold">
              every project.
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-base lg:justify-self-end">
            What we build is shaped by what we believe.
            Our philosophy guides the decisions we make,
            the relationships we build and the outcomes
            we work towards.
          </p>
        </div>

        {/* Vision and Mission */}
        <div className="mt-10 grid border-y border-white/20 md:grid-cols-2 lg:mt-14">
          
          {/* Vision */}
          <article className="group relative overflow-hidden border-b border-white/20 py-8 md:border-b-0 md:border-r md:py-10 md:pr-10 lg:pr-14">
            
            {/* Decorative number */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-2 top-4 font-heading
                text-[6rem] font-semibold
                leading-none text-transparent
                md:right-6 lg:text-[9rem]
              "
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.08)" }}
            >
              01
            </span>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-eyebrow text-brand-gold">
                  Looking ahead
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-brand-gold"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 font-heading text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                Our Vision<span className="text-brand-gold">.</span>
              </h3>

              <span className="mt-4 block h-px w-10 bg-brand-gold" />

              <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
                {company.vision}
              </p>
            </div>
          </article>

          {/* Mission */}
          <article className="group relative overflow-hidden py-8 md:py-10 md:pl-10 lg:pl-14">
            
            {/* Decorative number */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-2 top-4 font-heading
                text-[6rem] font-semibold
                leading-none text-transparent
                lg:text-[9rem]
              "
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.08)" }}
            >
              02
            </span>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-eyebrow text-brand-gold">
                  Moving forward
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-brand-gold"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 font-heading text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                Our Mission<span className="text-brand-gold">.</span>
              </h3>

              <span className="mt-4 block h-px w-10 bg-brand-gold" />

              <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
                {company.mission}
              </p>
            </div>
          </article>

        </div>

        {/* Closing brand statement */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-heading text-lg font-medium tracking-tight md:text-xl">
            Clear in purpose.
            <span className="text-brand-gold">
              {" "}Consistent in action.
            </span>
          </p>

          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            The Ayra Philosophy
          </span>
        </div>
      </Container>
    </Section>
  );
}