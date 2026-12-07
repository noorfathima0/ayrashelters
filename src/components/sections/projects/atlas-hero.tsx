"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import { featuredProjects } from "@/data/projects";

export function AtlasHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = featuredProjects[activeIndex];

  const totalProjects = featuredProjects.length;

  function previousProject() {
    setActiveIndex(
      (current) =>
        (current - 1 + totalProjects) % totalProjects
    );
  }

  function nextProject() {
    setActiveIndex(
      (current) => (current + 1) % totalProjects
    );
  }

  if (!activeProject) {
    return null;
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Ayra Shelters, I would like to know more about ${activeProject.title} and discuss the available opportunities.`
  );

  return (
    /* Reduced top and bottom padding */
    <section className="relative overflow-hidden bg-background pb-8 pt-24 md:pb-12 md:pt-28">
      <Container>

        {/* Section identification */}
        <div className="mb-4 flex items-center justify-between gap-4 border-y border-border py-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              The Ayra Portfolio
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            01 / PROJECT ATLAS
          </span>
        </div>

        {/* Cinematic project showcase - removed rigid min-heights */}
        <div className="relative isolate flex flex-col overflow-hidden rounded-card bg-primary">
          
          {/* Dynamic project background */}
          <div
            key={`image-${activeProject.slug}`}
            className="atlas-image-enter absolute inset-0 -z-30"
          >
            <Image
              src={activeProject.coverImage}
              alt=""
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* Horizontal gradient */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0 -z-20
              bg-linear-to-r from-black/90 via-black/55 to-black/15
            "
          />

          {/* Vertical gradient */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0 -z-20
              bg-linear-to-t from-black/90 via-transparent to-black/30
            "
          />

          {/* Architectural grid overlay */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0 -z-10 opacity-[0.05]
              bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
              bg-size-[80px_80px]
            "
          />

          {/* Top technical information */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-5 md:px-8 md:pt-6 lg:px-10">
            <div className="flex items-center gap-3">
              <Crosshair size={16} strokeWidth={1} aria-hidden="true" className="text-brand-gold" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/75">
                Ayra Shelters / Portfolio
              </span>
            </div>
            <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-gold sm:flex">
              <span className="size-1.5 rounded-full bg-brand-gold" />
              Featured Development
            </span>
          </div>

          {/* Main hero content - tighter padding & smaller text */}
          <div className="flex flex-1 items-center px-5 py-6 md:px-8 md:py-8 lg:px-10">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-6 shrink-0 bg-brand-gold" />
                <span className="text-eyebrow text-brand-gold">
                  Project Atlas
                </span>
              </div>

              <h1 className="font-heading text-[clamp(2.25rem,3.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-white">
                <span className="sr-only">Ayra Shelters Project Atlas: </span>
                <span className="block">Places shaped</span>
                <span className="block">by</span>
                <span className="block text-brand-gold">possibilities.</span>
              </h1>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                Explore the developments, spaces and
                opportunities that define our journey
                and shape what comes next.
              </p>

              <a
                href="#project-explorer"
                className="
                  group mt-5 inline-flex min-h-10 items-center justify-center gap-3
                  rounded-button bg-brand-gold px-4 py-2 text-sm font-semibold
                  text-primary transition-colors hover:bg-white
                  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white
                "
              >
                Explore Our Projects
                <ArrowDown
                  size={16}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* Featured project information */}
          <div className="relative mx-5 border-t border-white/25 md:mx-8 lg:mx-10">
            <div className="grid items-end gap-4 py-4 md:grid-cols-[minmax(0,1fr)_auto]">
              
              {/* Active project */}
              <div
                key={`project-${activeIndex}`}
                aria-live="polite"
                className="atlas-project-enter min-w-0"
              >
                <div className="mb-1 flex items-center gap-3">
                  <span className="font-mono text-[10px] text-brand-gold">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(totalProjects).padStart(2, "0")}
                  </span>
                  <span className="h-px w-5 bg-white/30" />
                  <span className="text-[9px] uppercase tracking-widest text-white/60">
                    Featured Project
                  </span>
                </div>

                <h2 className="font-heading text-lg font-medium tracking-tight text-white md:text-xl lg:text-2xl">
                  {activeProject.title}
                </h2>

                <div className="mt-1 flex items-start gap-1.5 text-xs text-white/65">
                  <MapPin size={13} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" />
                  <span>{activeProject.location}</span>
                </div>
              </div>

              {/* Project controls */}
              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <a
                  href={`https://wa.me/918778785266?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-9 items-center gap-2 text-xs font-medium text-white transition-colors hover:text-brand-gold"
                >
                  Enquire About Project
                  <ArrowUpRight size={15} aria-hidden="true" className="text-brand-gold" />
                </a>

                <span aria-hidden="true" className="hidden h-5 w-px bg-white/20 sm:block" />

                {totalProjects > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={previousProject}
                      aria-label="Previous featured project"
                      className="
                        flex size-8 cursor-pointer items-center justify-center
                        rounded-full border border-white/30 text-white transition-colors
                        hover:border-brand-gold hover:bg-brand-gold hover:text-primary
                        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold
                      "
                    >
                      <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={nextProject}
                      aria-label="Next featured project"
                      className="
                        flex size-8 cursor-pointer items-center justify-center
                        rounded-full border border-white/30 text-white transition-colors
                        hover:border-brand-gold hover:bg-brand-gold hover:text-primary
                        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold
                      "
                    >
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Project navigation indicators */}
            <div className="flex gap-1.5 pb-3">
              {featuredProjects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${project.title}`}
                  aria-pressed={index === activeIndex}
                  className="group flex h-3 flex-1 cursor-pointer items-center"
                >
                  <span
                    className={`
                      h-0.5 w-full transition-colors duration-300
                      ${index === activeIndex ? "bg-brand-gold" : "bg-white/25 group-hover:bg-white/60"}
                    `}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero closing information */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="size-1.5 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              An exploration of our portfolio
            </span>
          </div>
          <p className="text-xs font-medium text-accent-dark">
            Building Beyond Boundaries.
          </p>
        </div>
      </Container>
    </section>
  );
}