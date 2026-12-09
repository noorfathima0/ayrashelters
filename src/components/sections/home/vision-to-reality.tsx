import Link from "next/link";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ImageComparison } from "@/components/ui/image-comparison";
import { transformation } from "@/data/transformations";

export function VisionToReality() {
  return (
    <Section
      id="vision-to-reality"
      // ✅ Override default section padding & force background
      className="bg-background py-10 md:py-14"
    >
      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-border pb-2.5 sm:mb-5 sm:pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Vision to Reality
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            04 / TRANSFORMATION
          </span>
        </div>

        {/* Editorial heading */}
        <div className="mb-5 md:mb-7">
          <h2 className="heading-section">
            Every vision
            <span className="block text-accent-dark">begins somewhere.</span>
          </h2>
        </div>

        {/* Main layout */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-12">
          {/* Interactive visual */}
          <figure className="min-w-0">
            <ImageComparison
              beforeImage={transformation.beforeImage}
              afterImage={transformation.afterImage}
              beforeAlt={transformation.beforeAlt}
              afterAlt={transformation.afterAlt}
            />

            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-secondary sm:mt-4 sm:gap-3">
              <div className="flex items-center gap-2">
                <MoveHorizontal size={16} aria-hidden="true" />
                Drag to explore the transformation
              </div>

              {transformation.isDemo && (
                <span className="text-[11px] sm:text-xs">
                  Illustrative comparison
                </span>
              )}
            </figcaption>
          </figure>

          {/* Editorial content */}
          <div className="flex min-w-0 flex-col">
            <span className="mb-3 h-px w-10 bg-accent-dark sm:mb-4 sm:w-12" />

            <p className="text-eyebrow text-accent-dark">
              {transformation.category}
            </p>

            {/* ✅ Reduced clamp max from 3.5rem to 2.75rem */}
            <h3 className="mt-3 font-heading text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.04em] sm:mt-4">
              {transformation.title}.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-secondary sm:mt-4 sm:text-base">
              {transformation.description}
            </p>

            {/* Transformation principles */}
            <div className="mt-5 border-t border-border sm:mt-6">
              {[
                "Understand the potential",
                "Reimagine the possibilities",
                "Build with precision",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-border py-2.5 sm:gap-4 sm:py-3"
                >
                  <span className="shrink-0 text-[11px] text-accent-dark sm:text-xs">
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
              className="group mt-5 inline-flex w-fit min-h-10 items-center gap-3 rounded-button bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:mt-6 sm:min-h-11 sm:gap-4 sm:px-5 sm:py-3"
            >
              Start Your Transformation

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}