
"use client";

import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

import { projectStats } from "@/data/projects";

import type { ProjectStatus } from "@/types/project";

export type ProjectFilter = "all" | ProjectStatus;

interface PortfolioAtAGlanceProps {
  activeFilter?: ProjectFilter;
  onFilterChange?: (filter: ProjectFilter) => void;
}

const statistics: {
  id: string;
  value: number;
  label: string;
  description: string;
  filter: ProjectFilter;
}[] = [
  {
    id: "01",
    value: projectStats.total,
    label: "Total Projects",
    description: "Our complete collection",
    filter: "all",
  },
  {
    id: "02",
    value: projectStats.running,
    label: "Running Projects",
    description: "Current opportunities",
    filter: "running",
  },
  {
    id: "03",
    value: projectStats.upcoming,
    label: "Upcoming Projects",
    description: "Possibilities ahead",
    filter: "upcoming",
  },
  {
    id: "04",
    value: projectStats.closed,
    label: "Closed Projects",
    description: "Our portfolio journey",
    filter: "closed",
  },
];

export function PortfolioAtAGlance({
  activeFilter = "all",
  onFilterChange,
}: PortfolioAtAGlanceProps) {
  function selectFilter(filter: ProjectFilter) {
    onFilterChange?.(filter);

    document
      .getElementById("project-explorer")
      ?.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "instant"
          : "smooth",
      });
  }

  return (
    <Section
      id="portfolio-at-a-glance"
      className="bg-#E7E3DC"
    >
      <Container>

        {/* Section identification */}

        <div className="mb-10 flex items-center justify-between gap-4 border-t border-primary/15 pt-4">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              The Portfolio in Numbers
            </span>

          </div>

          <span className="text-right font-mono text-[10px] tracking-widest text-secondary md:text-xs">
            02 / OUR COLLECTION
          </span>

        </div>

        {/* Editorial heading */}

        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <h2 className="font-heading text-4xl font-medium leading-tight tracking-tight text-primary md:text-5xl lg:text-6xl">

            A portfolio of

            <span className="block text-accent-dark">
              possibilities.
            </span>

          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-secondary md:text-base">

            A collection of developments,
            opportunities and milestones across
            our real estate journey.

          </p>

        </div>

        {/* Interactive statistics */}

        <div className="grid grid-cols-2 overflow-hidden border border-primary/15 lg:grid-cols-4">

          {statistics.map((statistic, index) => {
            const isActive =
              activeFilter === statistic.filter;

            return (
              <button
                key={statistic.id}
                type="button"
                onClick={() =>
                  selectFilter(statistic.filter)
                }
                aria-pressed={isActive}
                className={`group relative min-w-0 overflow-hidden p-5 text-left transition-colors duration-500 md:p-8 ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-background text-primary hover:bg-primary hover:text-white"
                } ${
                  index % 2 === 0
                    ? "border-r border-primary/15"
                    : ""
                } ${
                  index < 2
                    ? "border-b border-primary/15 lg:border-b-0"
                    : ""
                } ${
                  index === 1
                    ? "lg:border-r lg:border-primary/15"
                    : ""
                }`}
              >

                {/* Reference and arrow */}

                <div className="mb-7 flex items-center justify-between">

                  <span
                    className={`font-mono text-[10px] tracking-widest ${
                      isActive
                        ? "text-brand-gold"
                        : "text-secondary group-hover:text-brand-gold"
                    }`}
                  >
                    REF. {statistic.id}
                  </span>

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className={`transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                      isActive
                        ? "text-brand-gold"
                        : "text-accent-dark group-hover:text-brand-gold"
                    }`}
                  />

                </div>

                {/* Statistic */}

                <span
                  className={`block font-heading text-[clamp(3rem,6vw,6rem)] font-medium leading-none tracking-[-0.06em] ${
                    isActive
                      ? "text-brand-gold"
                      : "text-primary group-hover:text-brand-gold"
                  }`}
                >

                  {String(statistic.value).padStart(2, "0")}

                </span>

                <h3 className="mt-5 font-heading text-base font-medium md:text-xl">

                  {statistic.label}

                </h3>

                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isActive
                      ? "text-white/60"
                      : "text-secondary group-hover:text-white/60"
                  }`}
                >

                  {statistic.description}

                </p>

                {/* Active indicator */}

                <div
                  className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-brand-gold transition-transform duration-500 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

              </button>
            );
          })}

        </div>

        {/* Closing strip */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

          <p className="text-xs text-secondary">

            Select a category to explore the collection.

          </p>

          <span className="font-mono text-[10px] tracking-widest text-accent-dark">

            AYRA / PORTFOLIO INDEX

          </span>

        </div>

      </Container>
    </Section>
  );
}
