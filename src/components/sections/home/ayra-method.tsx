import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ayraProcess } from "@/data/process";

export function AyraMethod() {
  return (
    <Section id="ayra-method" className="overflow-hidden bg-[#E7E3DC]">
      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-primary/15 pb-3 sm:mb-6">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              The Ayra Method
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            05 / OUR APPROACH
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-6 lg:gap-10">
          <h2 className="heading-section">
            A method behind
            <span className="block text-accent-dark">
              every milestone.
            </span>
          </h2>

          <p className="max-w-md text-body text-secondary md:justify-self-end">
            Great outcomes begin with a clear process. Our system-driven
            approach brings structure, purpose and accountability to every
            engagement.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-7 sm:mt-8 lg:mt-12">
          {/* Desktop connecting line — aligns with marker row */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[132px] hidden h-px bg-primary/20 lg:block xl:top-[148px]"
          />

          {/* ✅ 2-col on sm, 3-col on md, 5-col only at xl to avoid cramping */}
          <ol className="grid gap-x-6 gap-y-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-4 xl:gap-x-6">
            {ayraProcess.map((step, index) => (
              <li
                key={step.id}
                className="
                  group relative
                  border-l border-primary/20
                  pb-7 pl-7
                  last:border-transparent last:pb-0
                  sm:border-l-0 sm:pl-0
                  lg:pb-0
                  lg:pr-4 xl:pr-6
                "
              >
                {/* Oversized outlined number */}
                <span
                  aria-hidden="true"
                  className="
                    block font-heading text-[3.25rem]
                    font-semibold leading-none
                    tracking-[-0.06em]
                    text-transparent
                    transition-colors duration-300
                    group-hover:text-primary
                    sm:text-[4rem]
                    lg:text-[4.25rem]
                    xl:text-[5rem]
                  "
                  style={{
                    WebkitTextStroke: "1px var(--color-primary, #171A19)",
                  }}
                >
                  {step.id}
                </span>

                {/* Timeline marker — mobile: on the left rail; desktop: inline */}
                <div
                  aria-hidden="true"
                  className="
                    absolute left-[-5px] top-6
                    flex size-3 items-center
                    justify-center rounded-full
                    bg-accent-dark
                    sm:static sm:mt-4
                    lg:mt-5
                  "
                >
                  <span className="size-1 rounded-full bg-white" />
                </div>

                {/* Process title */}
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight sm:text-2xl lg:mt-4 xl:mt-5">
                  {step.title}
                </h3>

                {/* Subtitle */}
                <p className="mt-1.5 text-xs font-medium text-accent-dark sm:mt-2">
                  {step.subtitle}
                </p>

                {/* Description */}
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary sm:mt-4">
                  {step.description}
                </p>

                {/* Mobile step indicator (only in single-column mobile layout) */}
                {index < ayraProcess.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-7 h-px w-7 bg-primary/15 sm:hidden"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Closing statement */}
        <div className="mt-7 grid gap-4 border-t border-primary/20 pt-5 sm:mt-8 md:grid-cols-2 md:items-center md:gap-6 lg:mt-12">
          <p className="max-w-xl font-heading text-lg font-medium leading-snug tracking-tight sm:text-xl md:text-2xl">
            Built on systems.
            <span className="text-accent-dark"> Driven by quality.</span>
          </p>

          <Link
            href="/our-method"
            className="group inline-flex w-fit items-center gap-3 border-b border-primary pb-1.5 text-sm font-semibold text-primary sm:gap-4 sm:pb-2 md:justify-self-end"
          >
            Discover Our Approach

            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}