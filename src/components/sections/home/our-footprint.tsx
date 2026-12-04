
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Globe2,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { locations } from "@/data/locations";
import { cn } from "@/lib/utils";

export function OurFootprint() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeLocation = locations[activeIndex];

  return (
    <Section
      id="our-footprint"
      className="overflow-hidden bg-background"
    >
      <Container>

        {/* Section label */}

        <div className="mb-10 flex items-center justify-between gap-3 border-b border-border pb-5">

          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Our Footprint
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            06 / OUR PRESENCE
          </span>

        </div>

        {/* Section introduction */}

        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">

          <h2 className="heading-section">
            Rooted locally.
            <span className="block text-accent-dark">
              Thinking beyond borders.
            </span>
          </h2>

          <p className="max-w-md text-body text-secondary lg:justify-self-end">
            Connecting local expertise with broader
            opportunities across construction,
            development and real estate.
          </p>

        </div>

        {/* Main layout */}

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1.7fr_1fr] lg:items-center lg:gap-14">

          {/* Map container */}

          <div className="relative overflow-hidden rounded-card border border-border bg-[#EFEEE8]">

            {/* Map header */}

            <div className="flex items-center justify-between border-b border-border px-5 py-4 md:px-7">

              <div className="flex items-center gap-2 text-secondary">
                <Globe2 size={16} aria-hidden="true" />

                <span className="text-[10px] uppercase tracking-widest">
                  Geographical Presence
                </span>
              </div>

              <span className="text-[10px] tracking-widest text-secondary">
                02 REGIONS
              </span>

            </div>

            {/* Interactive map */}

            <div className="p-4 md:p-8">

              <div className="relative aspect-2000/857">

                <Image
                  src="/images/maps/world-map.svg"
                  alt="World map showing Ayra Shelters' geographical presence"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="pointer-events-none object-contain"
                />

                <svg
                viewBox="0 0 2000 857"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
                >
                <path
                    d={`
                    M ${locations[1].coordinates.x * 20}
                        ${locations[1].coordinates.y * 8.57}

                    Q 1430 280

                        ${locations[0].coordinates.x * 20}
                        ${locations[0].coordinates.y * 8.57}
                    `}
                    fill="none"
                    stroke="#A1845C"
                    strokeWidth="2.5"
                    strokeDasharray="7 8"
                    strokeLinecap="round"
                    opacity="0.8"
                />
                </svg>

                {/* Location markers */}

                {locations.map((location, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <button
                      key={location.id}
                      type="button"
                      aria-label={`Explore ${location.name}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      style={{
                        left: `${location.coordinates.x}%`,
                        top: `${location.coordinates.y}%`,
                      }}
                      className="
                        group absolute z-10
                        flex size-11
                        -translate-x-1/2
                        -translate-y-1/2
                        items-center justify-center
                        focus-visible:outline-2
                        focus-visible:outline-accent-dark
                      "
                    >

                      {/* Outer marker ring */}

                      <span
                        className={cn(
                          "absolute size-7 rounded-full border transition-colors",
                          isActive
                            ? "border-accent-dark bg-accent-dark/15"
                            : "border-accent-dark/30"
                        )}
                      />

                      {/* Marker dot */}

                      <span
                        className={cn(
                          "relative size-3 rounded-full border-2 border-white transition-colors",
                          isActive
                            ? "bg-primary"
                            : "bg-accent-dark"
                        )}
                      />

                      {/* Location label */}

                      <span
                        className={cn(
                          "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm px-3 py-1.5 text-[10px] font-medium transition-colors",
                          index === 0
                            ? "top-full"
                            : "bottom-full",
                          isActive
                            ? "bg-primary text-white"
                            : "bg-white text-primary"
                        )}
                      >
                        {location.name}
                      </span>

                    </button>
                  );
                })}

              </div>

            </div>

            {/* Map footer */}

            <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-4 md:px-7">

              <span className="text-[10px] text-secondary">
                Select a location to explore
              </span>

              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent-dark" />

                <span className="text-[10px] text-secondary">
                  Regional Presence
                </span>
              </div>

            </div>

          </div>

          {/* Location information */}

          <div>

            {/* Location navigation */}

            <div className="flex gap-2 border-b border-border pb-5">

              {locations.map((location, index) => (
                <button
                  key={location.id}
                  type="button"
                  aria-pressed={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "min-h-11 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                    activeIndex === index
                      ? "border-primary bg-primary text-white"
                      : "border-border text-secondary hover:border-primary"
                  )}
                >
                  {location.name}
                </button>
              ))}

            </div>

            {/* Selected location */}

            <div
              aria-live="polite"
              className="pt-8"
            >

              <p className="text-eyebrow text-accent-dark">
                {activeLocation.label}
              </p>

              <h3 className="
                mt-4 font-heading
                text-[clamp(2.5rem,4vw,4rem)]
                font-semibold leading-none
                tracking--0.05em
              ">
                {activeLocation.name}
                <span className="text-accent-dark">.</span>
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm text-secondary">

                <MapPin size={16} aria-hidden="true" />

                {activeLocation.country}

              </div>

              <p className="mt-6 text-body leading-relaxed text-secondary">
                {activeLocation.description}
              </p>

              {/* Location link */}

              <a
                href={activeLocation.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group mt-7 inline-flex items-center
                  gap-3 border-b border-primary
                  pb-2 text-sm font-semibold
                  text-primary
                "
              >
                Explore Location

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                />

              </a>

            </div>

          </div>

        </div>

        {/* Closing statement */}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">

          <p className="font-heading text-xl font-medium tracking-tight md:text-2xl">
            Local understanding.
            <span className="text-accent-dark">
              {" "}Broader possibilities.
            </span>
          </p>

          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"
          >
            Connect With Us
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>

        </div>

      </Container>
    </Section>
  );
}
