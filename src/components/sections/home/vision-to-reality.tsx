
import Link from "next/link";
import {
  ArrowUpRight,
  MoveHorizontal,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ImageComparison } from "@/components/ui/image-comparison";
import { transformation } from "@/data/transformations";

export function VisionToReality() {
  return (
    <Section
      id="vision-to-reality"
      className="bg-background"
    >
      <Container>

        {/* Section label */}

        <div className="mb-10 flex items-center justify-between border-b border-border pb-5">

          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Vision to Reality
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            04 / TRANSFORMATION
          </span>

        </div>

        {/* Editorial heading */}

        <div className="mb-10 md:mb-14">

          <h2 className="heading-section">
            Every vision
            <span className="block text-accent-dark">
              begins somewhere.
            </span>
          </h2>

        </div>

        {/* Main layout */}

        <div className="grid gap-8 lg:grid-cols-[1.65fr_1fr] lg:items-center lg:gap-16">

          {/* Interactive visual */}

          <figure>

            <ImageComparison
              beforeImage={transformation.beforeImage}
              afterImage={transformation.afterImage}
              beforeAlt={transformation.beforeAlt}
              afterAlt={transformation.afterAlt}
            />

            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-2 text-xs text-secondary">

                <MoveHorizontal
                  size={17}
                  aria-hidden="true"
                />

                Drag to explore the transformation

              </div>

              {transformation.isDemo && (
                <span className="text-xs text-secondary">
                  Illustrative comparison
                </span>
              )}

            </figcaption>

          </figure>

          {/* Editorial content */}

          <div className="flex flex-col">

            <span className="mb-5 h-px w-12 bg-accent-dark" />

            <p className="text-eyebrow text-accent-dark">
              {transformation.category}
            </p>

            <h3 className="
              mt-4 font-heading
              text-[clamp(2rem,3vw,3.5rem)]
              font-semibold leading-[1.12]
              tracking-[-0.045em]
            ">
              {transformation.title}.
            </h3>

            <p className="mt-5 text-body leading-relaxed text-secondary">
              {transformation.description}
            </p>

            {/* Transformation principles */}

            <div className="mt-8 border-t border-border">

              {[
                "Understand the potential",
                "Reimagine the possibilities",
                "Build with precision",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-border py-4"
                >

                  <span className="text-xs text-accent-dark">
                    0{index + 1}
                  </span>

                  <span className="text-sm font-medium text-primary">
                    {item}
                  </span>

                </div>
              ))}

            </div>

            {/* CTA */}

            <Link
              href="/contact"
              className="
                group mt-8 inline-flex w-fit
                min-h-11 items-center gap-4
                rounded-button bg-primary
                px-5 py-3 text-sm font-semibold
                text-white transition-colors
                hover:bg-accent-dark
              "
            >
              Start Your Transformation

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="
                  transition-transform
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />

            </Link>

          </div>

        </div>

      </Container>
    </Section>
  );
}
