import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

export function DiscoverHero() {
  return (
    <section className="overflow-hidden bg-background pb-10 pt-20 md:pb-14 md:pt-24">
      <Container>
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" aria-hidden="true" />
            <span className="text-eyebrow text-accent-dark">Discover Ayra</span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / WHO WE ARE
          </span>
        </div>

        {/* Heading & Text */}
        <div className="grid gap-4 py-5 md:grid-cols-2 md:items-end md:gap-8 lg:grid-cols-[1.5fr_1fr] lg:py-6">
          <h1 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
            More than buildings.
            <span className="block text-accent-dark">We build possibilities.</span>
          </h1>
          <div className="md:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-secondary">
              {company.introduction}
            </p>
          </div>
        </div>

        {/* Image */}
        <figure>
          <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-primary sm:aspect-video lg:aspect-[2.2/1]">
            <Image
              src="/images/discover/hero.webp"
              alt="Contemporary architectural exterior"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Minimal overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Simple bottom bar inside the image to save space */}
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-5 text-white sm:px-8 sm:py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {company.tagline}
                </p>
              </div>
              <a
                href="#our-story"
                className="group flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent-dark"
              >
                Get to know us
                <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </figcaption>
          </div>
        </figure>
      </Container>
    </section>
  );
}