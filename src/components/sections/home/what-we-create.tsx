
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function WhatWeCreate() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];

  return (
    <Section
      id="what-we-create"
      className="bg-surface"
    >
      <Container>

        {/* Section label */}
        <div className="mb-10 flex items-center justify-between border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Our Expertise
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / WHAT WE DO
          </span>
        </div>

        {/* Section introduction */}
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">

          <h2 className="heading-section">
            Beyond construction.
            <span className="block text-accent-dark">
              Beyond expectations.
            </span>
          </h2>

          <p className="max-w-md text-body text-secondary lg:justify-self-end">
            From building spaces to unlocking property opportunities,
            discover our comprehensive range of construction,
            development and real estate services.
          </p>

        </div>

        {/* Interactive service explorer */}
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* Service navigation */}
          <div className="order-2 lg:order-1">

            {services.map((service, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={service.id}
                  className="border-b border-border"
                >

                  <h3>
                    <button
                      id={`service-button-${service.id}`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`service-panel-${service.id}`}
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "group flex w-full items-center gap-4 py-5 text-left md:py-6",
                        "transition-colors duration-300",
                        isActive
                          ? "text-primary"
                          : "text-secondary hover:text-primary"
                      )}
                    >

                      {/* Service number */}
                      <span
                        className={cn(
                          "text-xs font-medium",
                          isActive
                            ? "text-accent-dark"
                            : "text-secondary"
                        )}
                      >
                        {service.id}
                      </span>

                      {/* Service name */}
                      <span className="flex-1 font-heading text-lg font-semibold tracking-tight md:text-xl">
                        {service.title}
                      </span>

                      {/* Indicator */}
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full border",
                          "transition-colors duration-300",
                          isActive
                            ? "border-primary bg-primary text-white"
                            : "border-border group-hover:border-primary"
                        )}
                      >
                        {isActive ? (
                          <Minus size={16} aria-hidden="true" />
                        ) : (
                          <Plus size={16} aria-hidden="true" />
                        )}
                      </span>

                    </button>
                  </h3>

                  {/* Selected service description */}
                  <div
                    id={`service-panel-${service.id}`}
                    aria-labelledby={`service-button-${service.id}`}
                    hidden={!isActive}
                    className="pb-6 pl-8"
                  >
                    <p className="max-w-sm text-sm leading-relaxed text-secondary">
                      {service.description}
                    </p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {service.subServices.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 bg-accent-dark"
                          />

                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/expertise/${service.slug}`}
                      className="mt-5 inline-flex items-center gap-2 border-b border-accent-dark pb-1 text-sm font-semibold text-accent-dark"
                    >
                      Explore Service
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>

                </div>
              );
            })}

          </div>

          {/* Featured service image */}
          <div className="order-1 lg:order-2">

            <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-primary lg:sticky lg:top-28 lg:aspect-5/5">

              <Image
                key={activeService.image}
                src={activeService.image}
                alt={activeService.title}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-black/10" />

              {/* Image index */}
              <div className="absolute left-5 top-5 md:left-7 md:top-7">
                <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs text-white backdrop-blur-md">
                  {activeService.id} / 0{services.length}
                </span>
              </div>

              {/* Architectural corner detail */}
              <div
                aria-hidden="true"
                className="absolute right-5 top-5 size-6 border-r border-t border-white/60 md:right-7 md:top-7"
              />

              {/* Image caption */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">

                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {activeService.category}
                </p>

                <div className="flex items-end justify-between gap-4">

                  <p className="font-heading text-2xl font-semibold leading-tight md:text-4xl">
                    {activeService.title}
                  </p>

                  <Link
                    href={`/expertise/${activeService.slug}`}
                    aria-label={`Explore ${activeService.title}`}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-primary"
                  >
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Section CTA */}
        <div className="mt-12 flex justify-center border-t border-border pt-8">

          <Link
            href="/expertise"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-primary"
          >
            Discover Our Complete Expertise

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </Container>
    </Section>
  );
}
