
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ayraProcess } from "@/data/process";

export function AyraMethod() {
  return (
    <Section
      id="ayra-method"
      className="overflow-hidden bg-#E7E3DC"
    >
      <Container>

        {/* Section label */}

        <div className="mb-10 flex items-center justify-between border-b border-primary/15 pb-5">

          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              The Ayra Method
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            05 / OUR APPROACH
          </span>

        </div>

        {/* Editorial introduction */}

        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">

          <h2 className="heading-section">
            A method behind
            <span className="block text-accent-dark">
              every milestone.
            </span>
          </h2>

          <p className="max-w-md text-body text-secondary lg:justify-self-end">
            Great outcomes begin with a clear process.
            Our system-driven approach brings structure,
            purpose and accountability to every engagement.
          </p>

        </div>

        {/* Process timeline */}

        <div className="relative mt-14 lg:mt-20">

          {/* Desktop connecting line */}

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 top-105px
              hidden h-px bg-primary/20 lg:block
            "
          />

          <ol className="grid lg:grid-cols-5">

            {ayraProcess.map((step, index) => (
              <li
                key={step.id}
                className="
                  group relative
                  border-l border-primary/20
                  pb-10 pl-8
                  last:border-transparent last:pb-0
                  lg:border-0 lg:pb-0 lg:pl-0
                  lg:pr-6 xl:pr-10
                "
              >

                {/* Oversized outlined number */}

                <span
                  aria-hidden="true"
                  className="
                    block font-heading text-[4rem]
                    font-semibold leading-none
                    tracking-[-0.07em]
                    text-transparent
                    transition-colors duration-300
                    group-hover:text-primary
                    lg:text-[5rem]
                  "
                  style={{
                    WebkitTextStroke:
                      "1px var(--color-primary, #171A19)",
                  }}
                >
                  {step.id}
                </span>

                {/* Timeline marker */}

                <div
                  aria-hidden="true"
                  className="
                    absolute -left-6px top-7
                    flex size-3 items-center
                    justify-center rounded-full
                    bg-accent-dark
                    lg:relative lg:left-auto lg:top-auto
                    lg:mt-4.75
                  "
                >
                  <span className="size-1 rounded-full bg-white" />
                </div>

                {/* Process title */}

                <h3 className="
                  mt-5 font-heading text-2xl
                  font-semibold tracking-tight
                  lg:mt-8
                ">
                  {step.title}
                </h3>

                {/* Subtitle */}

                <p className="
                  mt-2 text-xs font-medium
                  text-accent-dark
                ">
                  {step.subtitle}
                </p>

                {/* Description */}

                <p className="
                  mt-4 max-w-xs text-sm
                  leading-relaxed text-secondary
                ">
                  {step.description}
                </p>

                {/* Mobile step indicator */}

                {index < ayraProcess.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="
                      absolute bottom-3 left-8
                      h-px w-8 bg-primary/15
                      lg:hidden
                    "
                  />
                )}

              </li>
            ))}

          </ol>

        </div>

        {/* Closing statement */}

        <div className="
          mt-14 grid gap-6
          border-t border-primary/20 pt-8
          md:grid-cols-2 md:items-center
          lg:mt-20
        ">

          <p className="
            max-w-xl font-heading text-xl
            font-medium leading-snug
            tracking-tight md:text-2xl
          ">
            Built on systems.
            <span className="text-accent-dark">
              {" "}Driven by quality.
            </span>
          </p>

          <Link
            href="/our-method"
            className="
              group inline-flex w-fit items-center
              gap-4 border-b border-primary
              pb-2 text-sm font-semibold
              text-primary md:justify-self-end
            "
          >
            Discover Our Approach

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

      </Container>
    </Section>
  );
}
