
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { companyStats } from "@/data/company";

export function AyraInNumbers() {
  return (
    <Section
      id="ayra-intro"
      className="bg-background py-12 md:py-16"
    >
      <Container>

        {/* Section label */}
        <div className="mb-6 flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Discover Ayra
            </span>
          </div>

          <span className="text-xs tracking-widest text-secondary">
            01 / WHO WE ARE
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">

          <div className="lg:col-span-7">
            <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.045em]">
              More than buildings.
              <span className="block text-accent-dark">
                We create possibilities.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-lg text-base leading-relaxed text-secondary md:text-lg">
              At Ayra Shelters, we bring together quality
              construction, thoughtful planning and a
              system-driven approach to create spaces
              built for the future.
            </p>

            <Link
              href="/discover"
              className="group mt-6 inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-primary"
            >
              Get to know us

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid border-y border-border md:mt-10 md:grid-cols-3 md:divide-x md:divide-border">

          {companyStats.map((stat, index) => (
            <article
              key={stat.id}
              className={`
                group relative py-8
                md:px-8 md:py-10
                lg:px-12 lg:py-12
                ${index === 0 ? "md:pl-0 lg:pl-0" : ""}
                ${index !== 0 ? "border-t border-border md:border-t-0" : ""}
              `}
            >
              {/* Index */}
              <span
                aria-hidden="true"
                className="text-xs tracking-widest text-secondary"
              >
                / {stat.id}
              </span>

              {/* Number */}
              <p className="mt-5 font-heading text-[clamp(4rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.07em] text-primary">
                {stat.value}
                <span className="text-[0.55em] text-accent-dark">
                  {stat.suffix}
                </span>
              </p>

              {/* Label */}
              <h3 className="mt-3 text-base font-semibold tracking-normal md:text-lg">
                {stat.label}
              </h3>

              <p className="mt-2 text-sm text-secondary">
                {stat.description}
              </p>

            </article>
          ))}

        </div>

        {/* Closing statement */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-secondary">
            Every project. A commitment to quality.
          </p>

          <span className="text-xs uppercase tracking-widest text-accent-dark">
            JOIN US IN CREATING THE FUTURE
          </span>
        </div>

      </Container>
    </Section>
  );
}
