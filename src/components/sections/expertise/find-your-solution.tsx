"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Compass,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";
import {
  getServiceBySlug,
  type Service,
} from "@/data/services";

export function FindYourSolution() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSolution = solutions[activeIndex];

  const recommendedServices =
  activeSolution.serviceSlugs
    .map(getServiceBySlug)
    .filter(
      (service): service is Service =>
        service !== undefined
    );

  const whatsappMessage = encodeURIComponent(
    `Hello Ayra Shelters,
I would like to discuss the following requirement:

${activeSolution.title}

I would appreciate guidance on the available solutions.
Thank you.`
  );

  const whatsappUrl = `https://wa.me/918778785266?text=${whatsappMessage}`;

  return (
    <Section
      id="find-your-solution"
      className="relative isolate overflow-hidden bg-background"
    >
      <Container>
        {/* Section label */}
        <div className="mb-8 flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Find Your Solution
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            04 / YOUR NEXT STEP
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 text-eyebrow text-accent-dark">
              Start with your ambition
            </p>
            <h2 className="font-heading text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
              Your ambition.
              <span className="block text-accent-dark">
                The right expertise.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-secondary md:text-base lg:justify-self-end">
            Not sure where to begin? Tell us what you
            have in mind, and explore the expertise
            that could help move your vision forward.
          </p>
        </div>

        {/* Interactive solution finder */}
        <div className="mt-8 grid overflow-hidden rounded-card border border-border lg:grid-cols-[0.9fr_1.1fr]">
          
          {/* Left panel: Requirements */}
          <div className="bg-#E7E3DC/40 p-5 md:p-8 lg:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent-dark/30">
                <Compass size={20} className="text-accent-dark" aria-hidden="true" />
              </div>
              <div>
                <p className="text-eyebrow text-accent-dark">Step 01</p>
                <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">
                  What would you like to achieve?
                </h3>
              </div>
            </div>

            {/* Requirement options */}
            <div
              role="group"
              aria-label="Choose your property requirement"
              className="space-y-3"
            >
              {solutions.map((solution, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={solution.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="solution-recommendations"
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "group flex w-full items-center gap-4",
                      "rounded-button border p-3.5 text-left",
                      "transition-colors duration-300",
                      "focus-visible:outline-2 focus-visible:outline-accent-dark focus-visible:outline-offset-2",
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background hover:border-accent-dark"
                    )}
                  >
                    {/* Selection indicator */}
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border",
                        isActive
                          ? "border-brand-gold bg-brand-gold text-primary"
                          : "border-accent-dark/40"
                      )}
                    >
                      {isActive && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                    </span>

                    {/* Requirement content */}
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-sm font-semibold">
                        {solution.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-xs leading-relaxed",
                          isActive ? "text-white/60" : "text-secondary"
                        )}
                      >
                        {solution.subtitle}
                      </span>
                    </span>

                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform motion-safe:group-hover:translate-x-1",
                        isActive ? "text-brand-gold" : "text-accent-dark"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Recommended solutions */}
          <div
            id="solution-recommendations"
            className="
              relative isolate flex min-w-0 flex-col overflow-hidden
              bg-primary p-6 text-white md:p-8 lg:p-10
            "
          >
            {/* Architectural background */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
                bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
                bg-size-[50px_50px]
              "
            />

            {/* Panel label */}
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <p className="text-eyebrow text-brand-gold">Step 02 / Your Solution</p>
              <span className="text-[10px] tracking-widest text-white/40">
                {String(activeIndex + 1).padStart(2, "0")} / {String(solutions.length).padStart(2, "0")}
              </span>
            </div>

            {/* Dynamic recommendation heading */}
            <div aria-live="polite" className="mt-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 px-2.5 py-1.5">
                <span className="size-1.5 rounded-full bg-brand-gold" />
                <span className="text-[9px] uppercase tracking-wider text-brand-gold">
                  Based on your requirement
                </span>
              </div>

              <h3 className="mt-4 font-heading text-[clamp(1.75rem,2.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.045em]">
                {activeSolution.headline}
              </h3>
              
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                {activeSolution.description}
              </p>
            </div>

            {/* Recommended services */}
            <div className="mt-6">
              <p className="mb-3 text-eyebrow text-brand-gold">Recommended expertise</p>
              <div className="border-t border-white/15">
                {recommendedServices.map((service, index) => (
                  <Link
                    key={service.id}
                    href={`/expertise/${service.slug}`}
                    className="
                      group flex items-center justify-between gap-4
                      border-b border-white/15 py-4 transition-colors
                      hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-brand-gold
                    "
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] tracking-widest text-brand-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-heading text-sm font-medium sm:text-base">
                        {service.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-brand-gold transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Personalized enquiry CTA */}
            <div className="mt-auto pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex min-h-12 w-full items-center justify-between gap-3
                  rounded-button bg-brand-gold px-5 py-3 text-sm font-semibold
                  text-primary transition-colors hover:bg-white
                "
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle size={18} aria-hidden="true" className="shrink-0" />
                  Discuss My Requirements
                </span>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
              </a>
              <p className="mt-3 text-[10px] leading-relaxed text-white/50 sm:text-xs">
                Start a conversation with our team to explore the possibilities for your specific requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Closing editorial statement */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              Your journey starts here
            </span>
          </div>
          <p className="font-heading text-base font-medium tracking-tight text-accent-dark">
            Every ambition deserves a starting point.
          </p>
        </div>
      </Container>
    </Section>
  );
}