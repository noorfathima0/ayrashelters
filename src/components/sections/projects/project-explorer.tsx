
"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  LayoutGrid,
  List,
  Plus,
  X,
  SlidersHorizontal,
  ChevronDown,
  Compass,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/projects/project-card";

import {
  projects,
  projectStats,
  projectRegions,
  projectCategories,
  projectCategoryLabels,
} from "@/data/projects";

import type {
  Project,
  ProjectCategory,
} from "@/types/project";

import type {
  ProjectFilter,
} from "./portfolio-at-a-glance";

interface ProjectExplorerProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onProjectSelect: (project: Project) => void;
}

const PAGE_SIZE = 6;

const statusFilters: {
  id: ProjectFilter;
  label: string;
  count: number;
}[] = [
  {
    id: "all",
    label: "All Projects",
    count: projectStats.total,
  },
  {
    id: "running",
    label: "Running",
    count: projectStats.running,
  },
  {
    id: "upcoming",
    label: "Upcoming",
    count: projectStats.upcoming,
  },
  {
    id: "closed",
    label: "Closed",
    count: projectStats.closed,
  },
];

export function ProjectExplorer({
  activeFilter,
  onFilterChange,
  onProjectSelect,
}: ProjectExplorerProps) {
  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<ProjectCategory | "all">("all");

  const [region, setRegion] = useState("all");

  const [view, setView] =
    useState<"grid" | "list">("grid");

  const [pagination, setPagination] = useState({
    key: "",
    count: PAGE_SIZE,
  });

  const filterKey = JSON.stringify([
    activeFilter,
    search,
    category,
    region,
  ]);

  const visibleCount =
    pagination.key === filterKey
      ? pagination.count
      : PAGE_SIZE;

  /* Filter project catalogue */

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesStatus =
        activeFilter === "all" ||
        project.status === activeFilter;

      const matchesCategory =
        category === "all" ||
        project.category === category;

      const matchesRegion =
        region === "all" ||
        project.region === region;

      const searchableText = [
        project.title,
        project.location,
        project.region,
        project.developer,
        project.referenceCode,
        project.description,
        projectCategoryLabels[project.category],
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        searchableText.includes(query);

      return (
        matchesStatus &&
        matchesCategory &&
        matchesRegion &&
        matchesSearch
      );
    });
  }, [
    activeFilter,
    category,
    region,
    search,
  ]);

  const visibleProjects =
    filteredProjects.slice(0, visibleCount);

  const hasMore =
    visibleCount < filteredProjects.length;

  const hasActiveFilters =
    activeFilter !== "all" ||
    category !== "all" ||
    region !== "all" ||
    search.trim() !== "";

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setRegion("all");
    setPagination({
      key: "",
      count: PAGE_SIZE,
    });
    onFilterChange("all");
  }

  return (
    <Section
      id="project-explorer"
      className="scroll-mt-24 bg-background"
    >
      <Container>

        {/* Section identification */}

        <div className="mb-10 flex items-center justify-between gap-4 border-t border-border pt-4">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">

              Project Explorer

            </span>

          </div>

          <span className="text-right font-mono text-[10px] tracking-widest text-secondary md:text-xs">

            03 / THE PORTFOLIO

          </span>

        </div>

        {/* Heading */}

        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <h2 className="font-heading text-4xl font-medium leading-tight tracking-tight text-primary md:text-5xl lg:text-6xl">

            Find your next

            <span className="block text-accent-dark">

              possibility.

            </span>

          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-secondary md:text-base">

            Explore our collection of residential
            developments, managed farmland and
            upcoming property opportunities.

          </p>

        </div>

        {/* ==================================
            SEARCH AND FILTER PANEL
        ================================== */}

        <div className="mb-8 overflow-hidden rounded-card border border-border bg-white">

          {/* Search */}

          <div className="relative border-b border-border">

            <Search
              size={21}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-accent-dark"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search by project name or location..."
              aria-label="Search projects"
              className="h-16 w-full bg-transparent pl-14 pr-14 text-sm text-primary outline-none placeholder:text-secondary/70 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-dark md:text-base"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
              >

                <X size={19} />

              </button>
            )}

          </div>

          {/* Status filters */}

          <div className="flex flex-wrap gap-2 border-b border-border p-4 md:gap-3 md:p-5">

            {statusFilters.map((filter) => {
              const isActive =
                activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() =>
                    onFilterChange(filter.id)
                  }
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-button border px-3 py-2.5 text-xs font-medium transition-all duration-300 md:px-5 md:text-sm ${
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-border text-secondary hover:border-primary hover:text-primary"
                  }`}
                >

                  {filter.label}

                  <span
                    className={`font-mono text-[10px] ${
                      isActive
                        ? "text-brand-gold"
                        : "text-secondary/70"
                    }`}
                  >

                    {String(filter.count).padStart(2, "0")}

                  </span>

                </button>
              );
            })}

          </div>

          {/* Secondary filters */}

          <div className="flex flex-col gap-4 p-4 md:p-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex flex-wrap items-center gap-3">

              <SlidersHorizontal
                size={18}
                className="hidden text-accent-dark sm:block"
              />

              {/* Property category */}

              <div className="relative min-w-0 flex-1 sm:flex-none">

                <select
                  value={category}
                  onChange={(event) =>
                    setCategory(
                      event.target.value as
                        | ProjectCategory
                        | "all"
                    )
                  }
                  aria-label="Filter by property type"
                  className="h-11 w-full appearance-none rounded-button border border-border bg-background pl-4 pr-10 text-xs text-primary outline-none focus:border-accent-dark sm:w-48"
                >

                  <option value="all">
                    All Property Types
                  </option>

                  {projectCategories.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >

                      {projectCategoryLabels[item]}

                    </option>
                  ))}

                </select>

                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
                />

              </div>

              {/* Location filter */}

              <div className="relative min-w-0 flex-1 sm:flex-none">

                <select
                  value={region}
                  onChange={(event) =>
                    setRegion(event.target.value)
                  }
                  aria-label="Filter by location"
                  className="h-11 w-full appearance-none rounded-button border border-border bg-background pl-4 pr-10 text-xs text-primary outline-none focus:border-accent-dark sm:w-44"
                >

                  <option value="all">
                    All Locations
                  </option>

                  {projectRegions.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >

                      {item}

                    </option>
                  ))}

                </select>

                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
                />

              </div>

            </div>

            {/* Grid / List switcher */}

            <div className="flex w-fit overflow-hidden rounded-button border border-border">

              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`flex items-center gap-2 px-4 py-3 text-xs transition-colors ${
                  view === "grid"
                    ? "bg-primary text-white"
                    : "text-secondary hover:text-primary"
                }`}
              >

                <LayoutGrid size={16} />

                Grid

              </button>

              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={`flex items-center gap-2 px-4 py-3 text-xs transition-colors ${
                  view === "list"
                    ? "bg-primary text-white"
                    : "text-secondary hover:text-primary"
                }`}
              >

                <List size={17} />

                List

              </button>

            </div>

          </div>

        </div>

        {/* Results information */}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <p
            aria-live="polite"
            className="text-sm text-secondary"
          >

            Showing{" "}

            <span className="font-medium text-primary">

              {visibleProjects.length}

            </span>

            {" "}of{" "}

            <span className="font-medium text-primary">

              {filteredProjects.length}

            </span>

            {" "}projects

          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-xs font-medium text-accent-dark hover:text-primary"
            >

              <X size={14} />

              Reset Filters

            </button>
          )}

        </div>

        {/* ==================================
            PROJECT RESULTS
        ================================== */}

        {visibleProjects.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                : "grid gap-5"
            }
          >

            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={onProjectSelect}
              />
            ))}

          </div>
        ) : (

          /* Empty results */

          <div className="flex min-h-80 flex-col items-center justify-center rounded-card border border-dashed border-border bg-white px-6 py-12 text-center">

            <Compass
              size={48}
              strokeWidth={1}
              className="text-accent-dark"
            />

            <h3 className="mt-6 font-heading text-3xl font-medium text-primary">

              No projects found.

            </h3>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary">

              Try another search or adjust your
              filters to explore more possibilities.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 rounded-button bg-primary px-6 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
            >

              Clear All Filters

            </button>

          </div>
        )}

        {/* Load more */}

        {hasMore && (
          <div className="mt-12 flex flex-col items-center">

            <div className="mb-5 h-0.5 w-40 overflow-hidden bg-border">

              <div
                className="h-full bg-accent-dark transition-all duration-500"
                style={{
                  width: `${
                    (visibleProjects.length /
                      filteredProjects.length) *
                    100
                  }%`,
                }}
              />

            </div>

            <button
              type="button"
              onClick={() =>
                setPagination({
                  key: filterKey,
                  count: visibleCount + PAGE_SIZE,
                })
              }
              className="group inline-flex items-center gap-5 rounded-button border border-primary px-6 py-4 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >

              Load More Projects

              <Plus
                size={18}
                className="transition-transform duration-300 group-hover:rotate-90"
              />

            </button>

            <p className="mt-4 text-xs text-secondary">

              {filteredProjects.length -
                visibleProjects.length}{" "}
              more projects to explore

            </p>

          </div>
        )}

        {/* Closing strip */}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">

          <p className="text-xs text-secondary">

            Different places. Different possibilities.

          </p>

          <span className="font-mono text-[10px] tracking-widest text-accent-dark">

            AYRA / PROJECT COLLECTION

          </span>

        </div>

      </Container>
    </Section>
  );
}
