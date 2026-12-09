"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Globe2 } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { locations } from "@/data/locations";
import { cn } from "@/lib/utils";

export function OurFootprint() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeLocation = locations[activeIndex];

  return (
    <Section id="our-footprint" className="overflow-hidden bg-background">
      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3 sm:mb-6">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Our Footprint
            </span>
          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            06 / OUR PRESENCE
          </span>
        </div>

        {/* Section introduction */}
        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-6 lg:gap-10">
          <h2 className="heading-section">
            Rooted locally.
            <span className="block text-accent-dark">
              Thinking beyond borders.
            </span>
          </h2>

          <p className="max-w-md text-body text-secondary md:justify-self-end">
            Connecting local expertise with broader opportunities across
            construction, development and real estate.
          </p>
        </div>

        {/* Main layout */}
        <div className="mt-7 grid gap-6 md:mt-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center lg:gap-9">
          {/* Map container */}
          <div className="relative min-w-0 overflow-hidden rounded-card border border-border bg-[#EFEEE8]">
            {/* Map header */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5 sm:py-4 md:px-7">
              <div className="flex min-w-0 items-center gap-2 text-secondary">
                <Globe2 size={16} aria-hidden="true" className="shrink-0" />

                <span className="truncate text-[10px] uppercase tracking-widest">
                  Geographical Presence
                </span>
              </div>

              <span className="shrink-0 text-[10px] tracking-widest text-secondary">
                02 REGIONS
              </span>
            </div>

            {/* Interactive map */}
            <div className="p-3 sm:p-4 md:p-8">
              {/* ✅ Cap width & keep wide aspect on mobile; let it breathe on larger screens */}
              <div className="relative mx-auto aspect-[2000/857] w-full max-w-[720px] lg:max-w-none">
                <Image
                  src="/images/maps/world-map.svg"
                  alt="World map showing Ayra Shelters' geographical presence"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 65vw"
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
                        flex size-9 sm:size-11
                        -translate-x-1/2 -translate-y-1/2
                        items-center justify-center
                        focus-visible:outline-2 focus-visible:outline-accent-dark
                        focus-visible:outline-offset-2
                      "
                    >
                      {/* Outer marker ring */}
                      <span
                        className={cn(
                          "absolute size-6 sm:size-7 rounded-full border transition-colors",
                          isActive
                            ? "border-accent-dark bg-accent-dark/15"
                            : "border-accent-dark/30"
                        )}
                      />

                      {/* Marker dot */}
                      <span
                        className={cn(
                          "relative size-2.5 sm:size-3 rounded-full border-2 border-white transition-colors",
                          isActive ? "bg-brand-red" : "bg-accent-dark"
                        )}
                      />

                      {/* Location label — clamp inside the map edges */}
                      <span
                        className={cn(
                          "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm px-2 py-1 text-[10px] font-medium transition-colors sm:px-3 sm:py-1.5",
                          index === 0 ? "top-full mt-1" : "bottom-full mb-1",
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
            <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5 sm:py-4 md:px-7">
              <span className="text-[10px] text-secondary">
                Select a location to explore
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <span className="size-2 rounded-full bg-accent-dark" />

                <span className="text-[10px] text-secondary">
                  Regional Presence
                </span>
              </div>
            </div>
          </div>

          {/* Location information */}
          <div className="min-w-0">
            {/* Location navigation — wrap & scroll-free on narrow screens */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-4 sm:pb-5">
              {locations.map((location, index) => (
                <button
                  key={location.id}
                  type="button"
                  aria-pressed={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "min-h-10 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm",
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
            <div aria-live="polite" className="pt-4 sm:pt-5">
              <p className="text-eyebrow text-accent-dark">
                {activeLocation.label}
              </p>

              {/* ✅ Fixed tracking typo & smaller max on mobile */}
              <h3 className="mt-3 font-heading text-[clamp(1.875rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] sm:mt-4">
                {activeLocation.name}
                <span className="text-accent-dark">.</span>
              </h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-secondary sm:mt-4">
                <MapPin size={16} aria-hidden="true" className="shrink-0" />
                {activeLocation.country}
              </div>

              <p className="mt-4 text-body leading-relaxed text-secondary sm:mt-5 md:mt-6">
                {activeLocation.description}
              </p>

              {/* Location link */}
              <a
                href={activeLocation.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-3 border-b border-primary pb-1.5 text-sm font-semibold text-primary sm:mt-6 sm:pb-2 md:mt-7"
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
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 sm:mt-8 sm:gap-6">
          <p className="font-heading text-lg font-medium tracking-tight sm:text-xl md:text-2xl">
            Local understanding.
            <span className="text-accent-dark"> Broader possibilities.</span>
          </p>

          <Link
            href="/contact"
            className="inline-flex min-h-10 items-center gap-3 text-sm font-semibold text-primary sm:min-h-11"
          >
            Connect With Us
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}