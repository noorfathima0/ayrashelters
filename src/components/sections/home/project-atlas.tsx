"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { featuredProjects } from "@/data/projects";
import type { Project, ProjectStatus } from "@/types/project";

type Filter = "all" | ProjectStatus;

export function ProjectAtlas() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = featuredProjects
    .filter(
      (project) =>
        activeFilter === "all" || project.status === activeFilter
    )
    .slice(0, 3);

  return (
    <Section 
      id="project-atlas" 
      dark 
      // ✅ Override the default huge section padding
      className="overflow-hidden py-10 md:py-14 lg:py-16" 
    >
      <Container>
        {/* Section label */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/15 pb-2.5 sm:mb-5 sm:pb-3">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-brand-gold" />
            <span className="text-eyebrow text-brand-gold">
              Project Atlas
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / OUR WORK
          </span>
        </div>

        {/* Introduction */}
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-6 lg:gap-10">
          <h2 className="heading-section">
            Spaces that
            <span className="block text-brand-gold">define us.</span>
          </h2>
          <p className="max-w-md text-sm text-white/65 md:text-body md:justify-self-end">
            Every project tells a different story. Explore our work across
            construction, development and transformation.
          </p>
        </div>

        {/* Project count — tightened margins */}
        <div
          aria-live="polite"
          className="my-4 flex items-center justify-between gap-3 sm:my-5"
        >
          <span className="text-[11px] text-white/50 sm:text-xs">
            Showing {visibleProjects.length} featured
            {visibleProjects.length === 1 ? " project" : " projects"}
          </span>
          <span className="shrink-0 text-[10px] uppercase tracking-widest text-white/50">
            Selected Works
          </span>
        </div>

        {/* Gallery — tighter gaps to bring cards closer to the text above */}
        {visibleProjects.length === 3 ? (
          <div className="grid gap-3 md:grid-cols-[1.15fr_0.85fr] md:gap-4 lg:gap-5">
            <div className="min-w-0">
              <ProjectCard
                project={visibleProjects[0]}
                onSelect={setSelectedProject}
                large
              />
            </div>
            <div className="grid min-w-0 gap-3 md:gap-4 lg:gap-5">
              {visibleProjects.slice(1).map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        ) : visibleProjects.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:gap-5">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="border border-white/15 py-8 text-center sm:py-12">
            <p className="text-sm text-white/60">
              No featured projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-3 text-sm text-brand-gold underline sm:mt-4"
            >
              View all projects
            </button>
          </div>
        )}

        {/* Bottom CTA — reduced spacing */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 sm:mt-6 sm:gap-6 sm:pt-5">
          <p className="max-w-sm text-[13px] text-white/60 sm:text-sm">
            Discover more of our work, from initial concepts to completed
            developments.
          </p>
          <Link
            href="/projects"
            className="group inline-flex min-h-10 items-center gap-3 rounded-button border border-white/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white hover:text-primary sm:min-h-11 sm:gap-4 sm:px-6 sm:py-3"
          >
            Explore Project Atlas
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>

      {/* Project details dialog */}
      {selectedProject && (
        <ProjectDialog
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </Section>
  );
}