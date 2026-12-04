
"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  className?: string;
  large?: boolean;
}

export function ProjectCard({
  project,
  onSelect,
  className,
  large = false,
}: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`View ${project.title} details`}
      aria-haspopup="dialog"
      className={cn(
        "group relative isolate block w-full",
        "overflow-hidden rounded-card bg-white/5",
        "text-left text-white",
        large
          ? "aspect-4/5 md:aspect-auto md:h-full md:min-h-140"
          : "aspect-4/3 md:aspect-16/10",
        className
      )}
    >
      {/* Project image */}

      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="
          object-cover transition-transform
          duration-700 ease-out
          motion-safe:group-hover:scale-105
        "
      />

      {/* Gradient overlay */}

      <div
        className="
          absolute inset-0
          bg-linear-to-t
          from-black/90 via-black/15 to-black/20
        "
      />

      {/* Top metadata */}

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5 md:p-6">

        <span
          className="
            rounded-full border border-white/30
            bg-black/20 px-3 py-1.5
            text-[10px] font-medium uppercase
            tracking-wider backdrop-blur-md
          "
        >
          {project.status ?? "Project Overview"}
        </span>

        <span className="text-xs tracking-widest text-white/80">
          / {project.id}
        </span>

      </div>

      {/* Project information */}

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">

        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-brand-gold">
          {project.category}
        </p>

        <div className="flex items-end justify-between gap-4">

          <div>
            <h3
              className={cn(
                "font-heading font-semibold leading-tight",
                large
                  ? "text-3xl md:text-5xl"
                  : "text-xl md:text-2xl"
              )}
            >
              {project.title}
            </h3>

            {project.location && (
              <div className="mt-3 flex items-center gap-2 text-xs text-white/70">
                <MapPin size={13} aria-hidden="true" />
                {project.location}
              </div>
            )}
          </div>

          <span
            className="
              flex size-11 shrink-0 items-center
              justify-center rounded-full
              border border-white/40
              transition-colors duration-300
              group-hover:bg-white
              group-hover:text-primary
              md:size-13
            "
          >
            <ArrowUpRight size={21} aria-hidden="true" />
          </span>

        </div>
      </div>
    </button>
  );
}
