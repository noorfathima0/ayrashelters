import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { companyStats } from "@/data/company";

export function AyraInNumbers() {
  return (
    <Section id="ayra-intro" className="bg-background py-10 md:py-14">
      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3 sm:mb-6">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Discover Ayra
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / WHO WE ARE
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[clamp(1.75rem,3.2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.04em]">
              More than buildings.
              <span className="block text-accent-dark">
                We create possibilities.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-lg text-sm leading-relaxed text-secondary md:text-base">
              At Ayra Shelters, we bring together quality construction,
              thoughtful planning and a system-driven approach to create
              spaces built for the future.
            </p>

            <Link
              href="/discover"
              className="group mt-4 inline-flex w-fit items-center gap-3 border-b border-primary pb-1.5 text-sm font-semibold text-primary sm:mt-5"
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
        <div className="mt-7 grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border md:mt-8">
          {companyStats.map((stat, index) => (
            <article
              key={stat.id}
              className={`
                group relative py-5 sm:py-6 md:px-6 md:py-7 lg:px-8
                ${index === 0 ? "sm:pl-0" : ""}
                ${index !== 0 ? "border-t border-border sm:border-t-0" : ""}
              `}
            >
              {/* Index */}
              <span
                aria-hidden="true"
                className="text-[10px] tracking-widest text-secondary sm:text-xs"
              >
                / {stat.id}
              </span>

              {/* Number — shrinks on short screens via min(vw,vh) */}
              <p className="mt-2 font-heading text-[clamp(2.75rem,min(7vw,10vh),6rem)] font-semibold leading-none tracking-[-0.06em] text-primary sm:mt-3">
                {stat.value}
                <span className="text-[0.55em] text-accent-dark">
                  {stat.suffix}
                </span>
              </p>

              {/* Label */}
              <h3 className="mt-2 text-sm font-semibold tracking-normal sm:text-base md:text-lg">
                {stat.label}
              </h3>

              <p className="mt-1.5 text-xs text-secondary sm:text-sm">
                {stat.description}
              </p>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <p className="text-[11px] text-secondary sm:text-xs">
            Every project. A commitment to quality.
          </p>

          <span className="text-[10px] uppercase tracking-widest text-accent-dark sm:text-xs">
            JOIN US IN CREATING THE FUTURE
          </span>
        </div>
      </Container>
    </Section>
  );
}