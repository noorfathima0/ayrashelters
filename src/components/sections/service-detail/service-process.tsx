"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Plus,
  Minus,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Crosshair,
  Check,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import type { Service } from "@/data/services";

import {
  serviceProcesses,
} from "@/data/service-processes";

interface ServiceProcessProps {
  service: Service;
}

export function ServiceProcess({
  service,
}: ServiceProcessProps) {

  const stages = serviceProcesses[service.slug];

  const [activeIndex, setActiveIndex] = useState(0);

  const activeStage =
    stages[activeIndex] ?? stages[0];

  const progress =
    ((activeIndex + 1) / stages.length) * 100;

  function previousStage() {
    setActiveIndex((current) =>
      Math.max(0, current - 1)
    );
  }

  function nextStage() {
    setActiveIndex((current) =>
      Math.min(stages.length - 1, current + 1)
    );
  }

  return (
    <Section
      id="service-process"
      className="relative isolate overflow-hidden scroll-mt-28 bg-#E7E3DC py-10! md:py-14!"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              How We Deliver
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            03 / PROCESS
          </span>
        </div>

        {/* Section introduction - reduced py */}
        <div className="grid gap-4 py-5 md:py-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h2 className="max-w-4xl font-heading text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-primary">
            From the first conversation
            <span className="block text-accent-dark">
              to the next milestone.
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-secondary md:text-base lg:justify-self-end">
            A structured approach to {service.title.toLowerCase()},
            with each stage focused on understanding
            requirements and moving forward with clarity.
          </p>
        </div>

        {/* Process journal */}
        <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          
          {/* Left — Active stage visual */}
          <div className="relative isolate overflow-hidden rounded-card border border-border bg-background">
            
            {/* Architectural grid */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 -z-10 opacity-[0.035]
                bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)]
                bg-size-[40px_40px]
              "
            />

            {/* Panel header - tightened */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 md:px-6">
              <div className="flex items-center gap-3">
                <Crosshair size={18} strokeWidth={1} aria-hidden="true" className="text-accent-dark" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent-dark">
                  Process Journal
                </span>
              </div>
              <span className="font-mono text-[10px] text-secondary md:text-xs">
                AYRA / {service.id}
              </span>
            </div>

            {/* Oversized active stage - drastically reduced height */}
            <div
              key={activeStage.id}
              className="process-stage-enter px-5 py-8 text-center md:px-6 md:py-20"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-secondary">
                Current Stage
              </p>

              <div className="relative mx-auto mt-2 max-w-200px">
                {/* Technical reference lines */}
                <span aria-hidden="true" className="absolute inset-x-0 top-1/2 -z-10 h-px bg-border" />
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 -z-10 w-px bg-border" />

                <span
                  className="block font-heading text-[clamp(3.5rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.09em] text-transparent"
                  style={{ WebkitTextStroke: "1.5px #A1845C" }}
                >
                  {activeStage.id}
                </span>
              </div>

              <p className="mt-2 font-heading text-[clamp(1.25rem,2vw,2rem)] font-semibold uppercase tracking-tight text-primary">
                {activeStage.label}
              </p>

              <p className="mt-2 font-mono text-[10px] text-accent-dark">
                STAGE {activeStage.id} OF {String(stages.length).padStart(2, "0")}
              </p>
            </div>

            {/* Progress visualization */}
            <div className="px-5 pb-4 md:px-6 md:pb-4">
              <div
                role="progressbar"
                aria-label="Selected process stage"
                aria-valuemin={1}
                aria-valuemax={stages.length}
                aria-valuenow={activeIndex + 1}
                className="h-1 overflow-hidden rounded-full bg-border"
              >
                <div
                  className="h-full rounded-full bg-accent-dark transition-[width] duration-500 motion-reduce:transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between gap-2">
                {stages.map((stage, index) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View stage ${stage.id}: ${stage.title}`}
                    aria-pressed={index === activeIndex}
                    className="flex min-h-8 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5"
                  >
                    <span
                      className={`
                        block size-2 rounded-full transition-colors
                        ${index <= activeIndex ? "bg-accent-dark" : "bg-border"}
                      `}
                    />
                    <span
                      className={`
                        font-mono text-[10px]
                        ${index === activeIndex ? "text-accent-dark" : "text-secondary"}
                      `}
                    >
                      {stage.id}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stage controls - reduced height */}
            <div className="grid grid-cols-2 border-t border-border">
              <button
                type="button"
                onClick={previousStage}
                disabled={activeIndex === 0}
                className="
                  group flex min-h-10 cursor-pointer items-center justify-center gap-2
                  border-r border-border text-xs font-medium text-primary
                  transition-colors hover:bg-primary hover:text-white
                  disabled:cursor-not-allowed disabled:opacity-30
                  disabled:hover:bg-transparent disabled:hover:text-primary
                "
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Previous
              </button>

              <button
                type="button"
                onClick={nextStage}
                disabled={activeIndex === stages.length - 1}
                className="
                  group flex min-h-10 cursor-pointer items-center justify-center gap-2
                  text-xs font-medium text-primary transition-colors
                  hover:bg-primary hover:text-white
                  disabled:cursor-not-allowed disabled:opacity-30
                  disabled:hover:bg-transparent disabled:hover:text-primary
                "
              >
                Next Stage
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right — Expandable process stages */}
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <p className="text-eyebrow text-accent-dark">
                The Journey
              </p>
              <span className="text-[10px] uppercase tracking-widest text-secondary">
                {String(stages.length).padStart(2, "0")} Stages
              </span>
            </div>

            {stages.map((stage, index) => {
              const isActive = index === activeIndex;

              return (
                <article key={stage.id} className="border-b border-border">
                  <h3>
                    <button
                      id={`process-button-${stage.id}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={isActive}
                      aria-controls={`process-stage-${stage.id}`}
                      className="group flex w-full cursor-pointer items-center gap-3 py-3 text-left md:gap-4 md:py-3"
                    >
                      <span
                        className={`
                          flex size-8 shrink-0 items-center justify-center rounded-full border
                          font-mono text-[10px] transition-colors duration-300 md:size-10 md:text-xs
                          ${
                            isActive
                              ? "border-primary bg-primary text-white"
                              : "border-border text-accent-dark group-hover:border-accent-dark"
                          }
                        `}
                      >
                        {stage.id}
                      </span>

                      <span
                        className={`
                          flex-1 font-heading text-base font-medium leading-tight tracking-tight
                          transition-colors md:text-lg
                          ${isActive ? "text-accent-dark" : "text-primary"}
                        `}
                      >
                        {stage.title}
                      </span>

                      <span
                        className={`
                          flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors
                          ${
                            isActive
                              ? "border-accent-dark bg-accent-dark text-white"
                              : "border-border text-primary"
                          }
                        `}
                      >
                        {isActive ? (
                          <Minus size={14} aria-hidden="true" />
                        ) : (
                          <Plus size={14} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* Expandable content - tightened */}
                  <div
                    id={`process-stage-${stage.id}`}
                    role="region"
                    aria-labelledby={`process-button-${stage.id}`}
                    hidden={!isActive}
                  >
                    {isActive && (
                      <div className="process-stage-enter pb-4 pl-0 sm:pl-13 md:pl-15">
                        <p className="text-sm leading-relaxed text-secondary">
                          {stage.description}
                        </p>
                        <div className="mt-3">
                          <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-accent-dark">
                            Stage Focus
                          </p>
                          <ul className="space-y-1.5">
                            {stage.activities.map((activity) => (
                              <li key={activity} className="flex items-start gap-2.5 text-xs text-primary md:text-sm">
                                <Check size={14} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-dark" />
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Closing navigation - tightened */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
          <div className="flex items-center gap-3">
            <span className="size-1.5 bg-accent-dark" />
            <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              A Structured Approach
            </p>
          </div>
          <Link
            href="/our-method"
            className="group inline-flex items-center gap-3 text-sm font-medium text-primary transition-colors hover:text-accent-dark"
          >
            Discover The Ayra Method
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}