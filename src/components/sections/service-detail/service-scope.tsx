
"use client";

import { useState } from "react";

import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { Service } from "@/data/services";

import {
  serviceCapabilities,
} from "@/data/service-capabilities";

interface ServiceScopeProps {
  service: Service;
}

export function ServiceScope({
  service,
}: ServiceScopeProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const capabilities = service.subServices;

  const activeCapability =
    capabilities[activeIndex] ?? capabilities[0];

  const capability =
    serviceCapabilities[service.slug][activeCapability];

  const hasMultipleCapabilities =
    capabilities.length > 1;

  const whatsappMessage = encodeURIComponent(
    `Hello Ayra Shelters, I am interested in ${activeCapability} under your ${service.title} services. I would like to discuss my requirements.`
  );

  return (
    <Section
      id="service-scope"
      dark
      className="relative isolate overflow-hidden scroll-mt-28"
    >

      {/* Architectural background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-[0.035]
          bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      <Container>

        {/* Section identification */}

        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">

          <div className="flex items-center gap-3">

            <span className="size-2 shrink-0 bg-brand-gold" />

            <span className="text-eyebrow text-brand-gold">
              Scope of Expertise
            </span>

          </div>

          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / CAPABILITIES
          </span>

        </div>

        {/* Section introduction */}

        <div className="grid gap-6 py-12 md:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

          <h2
            className="
              max-w-3xl font-heading
              text-[clamp(2.5rem,4.5vw,5rem)]
              font-semibold leading-[1.08]
              tracking-[-0.055em] text-white
            "
          >

            Expertise built around

            <span className="block text-brand-gold">
              your requirements.
            </span>

          </h2>

          <p className="max-w-md text-body leading-relaxed text-white/60 lg:justify-self-end">
            Explore the individual capabilities within our{" "}
            {service.title.toLowerCase()} services and
            discover how they can support your requirements.
          </p>

        </div>

        {/* Capability explorer */}

        <div
          className={`
            grid overflow-hidden rounded-card
            border border-white/15
            ${
              hasMultipleCapabilities
                ? "lg:grid-cols-[0.85fr_1.15fr]"
                : "grid-cols-1"
            }
          `}
        >

          {/* Capability navigation */}

          {hasMultipleCapabilities && (

            <div className="border-b border-white/15 bg-white/2.5 lg:border-b-0 lg:border-r">

              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5 md:px-7">

                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Explore Capabilities
                </p>

                <span className="font-mono text-xs text-brand-gold">
                  {String(capabilities.length).padStart(2, "0")}
                </span>

              </div>

              <div
                role="group"
                aria-label="Service capabilities"
              >

                {capabilities.map((item, index) => {

                  const isActive =
                    activeIndex === index;

                  return (

                    <button
                      key={item}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      aria-controls="capability-detail"
                      className={`
                        group relative flex w-full
                        cursor-pointer items-center
                        gap-4 border-b border-white/10
                        px-5 py-5 text-left
                        transition-colors duration-300
                        last:border-b-0
                        focus-visible:outline-2
                        focus-visible:outline-brand-gold
                        md:px-7 md:py-7
                        ${
                          isActive
                            ? "bg-brand-gold text-primary"
                            : "text-white/65 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >

                      <span
                        className={`
                          shrink-0 font-mono text-xs
                          ${
                            isActive
                              ? "text-primary/60"
                              : "text-brand-gold/70"
                          }
                        `}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1 font-heading text-base font-medium leading-snug md:text-lg">
                        {item}
                      </span>

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`
                          shrink-0 transition-transform
                          duration-300
                          ${
                            isActive
                              ? "opacity-100"
                              : "opacity-40 motion-safe:group-hover:translate-x-1"
                          }
                        `}
                      />

                    </button>

                  );

                })}

              </div>

            </div>

          )}

          {/* Dynamic capability detail */}

          <div
            id="capability-detail"
            aria-live="polite"
            className="relative isolate min-w-0 overflow-hidden"
          >

            {/* Decorative background number */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-16 -right-6 -z-10
                select-none font-heading
                text-[18rem] font-semibold
                leading-none tracking--0.1em
                text-transparent opacity-10
              "
              style={{
                WebkitTextStroke: "1px #C5A572",
              }}
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div
              key={activeCapability}
              className={`
                capability-content-enter
                p-6 md:p-10 lg:p-12
                ${
                  !hasMultipleCapabilities
                    ? "lg:grid lg:grid-cols-2 lg:gap-16"
                    : ""
                }
              `}
            >

              {/* Capability introduction */}

              <div>

                <div className="mb-8 flex items-center justify-between gap-4">

                  <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                    Capability /{" "}
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>

                  <Crosshair
                    size={22}
                    strokeWidth={1}
                    aria-hidden="true"
                    className="text-brand-gold/60"
                  />

                </div>

                <h3
                  className="
                    font-heading
                    text-[clamp(1.9rem,3vw,3.5rem)]
                    font-medium leading-tight
                    tracking-[-0.04em] text-white
                  "
                >
                  {activeCapability}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-white/65">
                  {capability?.description ??
                    service.description}
                </p>

                {capability && (

                  <div className="mt-7 flex items-center gap-3">

                    <span className="h-px w-8 shrink-0 bg-brand-gold" />

                    <p className="font-heading text-sm font-medium text-brand-gold">
                      {capability.statement}
                    </p>

                  </div>

                )}

              </div>

              {/* Capability considerations */}

              <div>

                {capability && (

                  <div
                    className={`
                      border-t border-white/15 pt-7
                      ${
                        hasMultipleCapabilities
                          ? "mt-9"
                          : "mt-9 lg:mt-0"
                      }
                    `}
                  >

                    <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/50">
                      Key Considerations
                    </p>

                    <ul className="grid gap-4 sm:grid-cols-2">

                      {capability.considerations.map(
                        (item) => (

                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-white/75"
                          >

                            <Plus
                              size={15}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-brand-gold"
                            />

                            {item}

                          </li>

                        )
                      )}

                    </ul>

                  </div>

                )}

                {/* Personalized enquiry */}

                <a
                  href={`https://wa.me/918778785266?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group mt-9 inline-flex
                    min-h-14 items-center
                    justify-center gap-5
                    rounded-button bg-brand-gold
                    px-6 py-4 text-sm font-semibold
                    text-primary transition-colors
                    hover:bg-white
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-brand-gold
                  "
                >

                  Discuss This Capability

                  <ArrowUpRight
                    size={19}
                    aria-hidden="true"
                    className="
                      shrink-0 transition-transform
                      motion-safe:group-hover:-translate-y-1
                      motion-safe:group-hover:translate-x-1
                    "
                  />

                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Explorer footer */}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-b border-white/15 pb-6">

          <div className="flex items-center gap-3">

            <span className="font-mono text-xs text-brand-gold">
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(capabilities.length).padStart(2, "0")}
            </span>

            <span className="h-px w-10 bg-white/20" />

            <span className="text-[10px] uppercase tracking-widest text-white/45">
              Capability Explorer
            </span>

          </div>

          {hasMultipleCapabilities && (

            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (current) =>
                    (current + 1) % capabilities.length
                )
              }
              className="
                group flex cursor-pointer
                items-center gap-3
                text-xs font-medium
                text-brand-gold hover:text-white
              "
            >

              Next Capability

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-1
                "
              />

            </button>

          )}

        </div>

      </Container>

    </Section>
  );
}
