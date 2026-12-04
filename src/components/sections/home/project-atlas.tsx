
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
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectStatus;

const filters: {
  label: string;
  value: Filter;
}[] = [
  { label: "All Projects", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Upcoming", value: "upcoming" },
];

export function ProjectAtlas() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("all");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const visibleProjects = featuredProjects
    .filter(
      (project) =>
        activeFilter === "all" ||
        project.status === activeFilter
    )
    .slice(0, 3);

  return (
    <Section
      id="project-atlas"
      dark
      className="overflow-hidden"
    >
      <Container>

        {/* Section label */}

        <div className="mb-10 flex items-center justify-between border-b border-white/15 pb-5">

          <div className="flex items-center gap-3">
            <span className="size-2 bg-brand-gold" />

            <span className="text-eyebrow text-brand-gold">
              Project Atlas
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/50 sm:text-xs">
            03 / OUR WORK
          </span>

        </div>

        {/* Introduction */}

        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">

          <h2 className="heading-section">
            Spaces that
            <span className="block text-brand-gold">
              define us.
            </span>
          </h2>

          <p className="max-w-md text-body text-white/65 lg:justify-self-end">
            Every project tells a different story.
            Explore our work across construction,
            development and transformation.
          </p>

        </div>

        {/* Filter navigation */}

        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/15 pb-6 md:mt-14">

          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "min-h-10 rounded-full border px-4 py-2",
                "text-xs font-medium transition-colors",
                "md:px-6 md:text-sm",
                activeFilter === filter.value
                  ? "border-white bg-white text-primary"
                  : "border-white/20 text-white/70 hover:border-white hover:text-white"
              )}
            >
              {filter.label}
            </button>
          ))}

        </div>

        {/* Project count */}

        <div
          aria-live="polite"
          className="my-6 flex items-center justify-between"
        >
          <span className="text-xs text-white/50">
            Showing {visibleProjects.length} featured
            {visibleProjects.length === 1
              ? " project"
              : " projects"}
          </span>

          <span className="text-[10px] uppercase tracking-widest text-white/50">
            Selected Works
          </span>
        </div>

        {/* Asymmetrical project gallery */}

        {visibleProjects.length === 3 ? (
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:gap-5">

            <ProjectCard
              project={visibleProjects[0]}
              onSelect={setSelectedProject}
              large
            />

            <div className="grid gap-4 md:gap-5">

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
          <div className="grid gap-5 md:grid-cols-2">

            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}

          </div>
        ) : (
          <div className="border border-white/15 py-20 text-center">

            <p className="text-sm text-white/60">
              No featured projects in this category yet.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-4 text-sm text-brand-gold underline"
            >
              View all projects
            </button>

          </div>
        )}

        {/* Bottom CTA */}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">

          <p className="max-w-sm text-sm text-white/60">
            Discover more of our work, from initial
            concepts to completed developments.
          </p>

          <Link
            href="/projects"
            className="
              group inline-flex min-h-11 items-center
              gap-4 rounded-button border border-white/30
              px-6 py-3 text-sm font-semibold
              transition-colors hover:bg-white
              hover:text-primary
            "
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
