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
          ? "aspect-4/5 md:aspect-auto md:h-full"
          : "aspect-4/3 md:aspect-video", 
        className
      )}
    >
      {/* Project image */}
      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        sizes={
          large
            ? "(max-width: 768px) 100vw, 55vw"
            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 45vw"
        }
        className="
          object-cover transition-transform
          duration-700 ease-out
          motion-safe:group-hover:scale-105
        "
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-black/20" />

      {/* Top metadata */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 md:p-5 lg:p-6">
        <span
          className="
            rounded-full border border-white/30
            bg-black/20 px-2.5 py-1
            text-[10px] font-medium uppercase
            tracking-wider backdrop-blur-md
            sm:px-3 sm:py-1.5
          "
        >
          {project.status ?? "Project Overview"}
        </span>

        <span className="shrink-0 text-[11px] tracking-widest text-white/80 sm:text-xs">
          / {project.id}
        </span>
      </div>

      {/* Project information */}
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 lg:p-6 xl:p-7">
        <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-brand-gold sm:mb-3">
          {project.category}
        </p>

        <div className="flex items-end justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <h3
              className={cn(
                "font-heading font-semibold leading-tight",
                large
                  ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                  : "text-lg sm:text-xl md:text-2xl"
              )}
            >
              {project.title}
            </h3>

            {/* ✅ Added Description */}
            {project.description && (
              <p
                className={cn(
                  "mt-2 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm",
                  large ? "max-w-xl" : "hidden sm:block max-w-xs"
                )}
              >
                {project.description}
              </p>
            )}

            {project.location && (
              <div className="mt-2 flex items-center gap-2 text-[11px] text-white/70 sm:mt-3 sm:text-xs">
                <MapPin size={13} aria-hidden="true" className="shrink-0" />
                <span className="truncate">{project.location}</span>
              </div>
            )}
          </div>

          <span
            className="
              flex size-9 shrink-0 items-center justify-center
              rounded-full border border-white/40
              transition-colors duration-300
              group-hover:bg-white group-hover:text-primary
              sm:size-11 md:size-12
            "
          >
            <ArrowUpRight size={18} aria-hidden="true" className="sm:hidden" />
            <ArrowUpRight size={21} aria-hidden="true" className="hidden sm:block" />
          </span>
        </div>
      </div>
    </button>
  );
}