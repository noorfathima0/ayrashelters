"use client";

import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Crosshair,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

import {
  methodFramework,
} from "@/data/method-framework";

export function AyraFramework() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStage = methodFramework[activeIndex];

  const totalStages = methodFramework.length;

  return (
    <Section
      id="ayra-framework"
      // ✅ Override default section padding and fix scroll margin
      className="scroll-mt-20 bg-background py-10 md:py-14"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-3 border-y border-border py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              The Ayra Framework
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            02 / OUR SYSTEM
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid items-end gap-4 py-6 md:gap-8 md:py-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          {/* ✅ Reduced heading clamp max from 3.5rem to 3rem */}
          <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-primary text-balance">
            A clear method.
            <span className="block text-accent-dark">
              A meaningful outcome.
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-secondary sm:text-[15px] lg:justify-self-end">
            Every possibility deserves a structured approach. Our framework
            brings clarity and direction to each stage of the journey.
          </p>
        </div>

        {/* Horizontal stage selector */}
        <div
          aria-label="Ayra framework stages"
          className="grid grid-cols-5 border border-border"
        >
          {methodFramework.map((stage, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`
                  group relative min-w-0 cursor-pointer overflow-hidden text-left
                  transition-colors duration-300 px-2 py-3 sm:px-4 sm:py-4 md:px-5 md:py-5
                  ${index > 0 ? "border-l border-border" : ""}
                  ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-background text-primary hover:bg-[#E7E3DC]" // ✅ Fixed invalid bg class
                  }
                `}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`
                      font-heading text-lg font-semibold tracking-tighter sm:text-2xl md:text-4xl
                      ${isActive ? "text-brand-gold" : "text-accent-dark/40"}
                    `}
                  >
                    {stage.id}
                  </span>

                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className={`
                      hidden transition-transform md:block
                      ${
                        isActive
                          ? "text-brand-gold"
                          : "text-secondary/50 group-hover:-translate-y-1 group-hover:translate-x-1"
                      }
                    `}
                  />
                </div>

                <span className="mt-1.5 block truncate text-[8px] font-semibold uppercase tracking-wide sm:text-[9px] md:mt-2 md:text-xs">
                  {stage.title}
                </span>

                <span
                  aria-hidden="true"
                  className={`
                    absolute inset-x-0 bottom-0 h-1 transition-colors duration-300
                    ${isActive ? "bg-brand-gold" : "bg-transparent"}
                  `}
                />
              </button>
            );
          })}
        </div>

        {/* Dynamic framework canvas */}
        <div className="relative isolate overflow-hidden bg-primary text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[length:60px_60px]"
          />

          <div
            key={activeStage.id}
            className="framework-content-enter grid gap-6 p-4 md:p-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10 lg:p-8"
          >
            {/* Stage identity */}
            <div className="relative flex min-w-0 flex-col justify-between border-b border-white/15 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <div className="flex items-center gap-3">
                <Crosshair size={16} strokeWidth={1.2} className="text-brand-gold" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-widest text-white/50 md:text-xs">
                  STAGE / {activeStage.id}
                </span>
              </div>

              <div className="py-4 lg:py-6">
                {/* ✅ Fixed invalid tracking class and reduced max size from 8rem to 6rem */}
                <span
                  aria-hidden="true"
                  className="framework-outline-number block font-heading text-[clamp(3.5rem,6vw,6rem)] font-semibold leading-[0.85] tracking-[-0.09em]"
                >
                  {activeStage.id}
                </span>
                <h3 className="mt-2 font-heading text-xl font-medium tracking-tight text-brand-gold md:text-2xl">
                  {activeStage.title}.
                </h3>
              </div>

              <p className="max-w-xs text-xs leading-relaxed text-white/60 md:text-sm">
                {activeStage.outcome}
              </p>
            </div>

            {/* Stage content */}
            <div className="flex min-w-0 flex-col justify-center">
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                The intention
              </p>

              <h3 className="font-heading text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-[1.1] tracking-[-0.045em]">
                {activeStage.headline}
                <span className="block text-brand-gold">
                  {activeStage.accent}
                </span>
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
                {activeStage.description}
              </p>

              <div className="mt-4 sm:mt-5">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/50">
                  What we focus on
                </p>
                <div className="grid gap-x-6 sm:grid-cols-2">
                  {activeStage.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-2.5 border-t border-white/15 py-2.5"
                    >
                      <Plus size={14} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" />
                      <span className="text-xs leading-relaxed text-white/80 sm:text-[13px]">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Framework navigation */}
          <div className="flex items-center justify-between gap-4 border-t border-white/15 px-4 py-3 md:px-6 lg:px-8">
            <span
              aria-live="polite"
              className="font-mono text-[10px] tracking-widest text-white/50 md:text-xs"
            >
              {activeStage.id} / {String(totalStages).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((index) => Math.max(index - 1, 0))}
                aria-label="Previous framework stage"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-primary disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-white sm:size-9"
              >
                <ArrowLeft size={15} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                disabled={activeIndex === totalStages - 1}
                onClick={() => setActiveIndex((index) => Math.min(index + 1, totalStages - 1))}
                aria-label="Next framework stage"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-brand-gold bg-brand-gold text-primary transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-25 sm:size-9"
              >
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Closing statement */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3 sm:py-4">
          <span className="text-[10px] uppercase tracking-widest text-secondary md:text-xs">
            Five stages. One shared purpose.
          </span>
          <span className="text-xs font-medium text-accent-dark md:text-sm">
            Progress through purpose.
          </span>
        </div>
      </Container>
    </Section>
  );
}