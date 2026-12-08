
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Building2,
  Trees,
  Map,
  Crosshair,
} from "lucide-react";

import type { Project } from "@/types/project";

interface ProjectMediaProps {
  project: Project;
  className?: string;
  priority?: boolean;
  allowVideo?: boolean;
}

export function ProjectMedia({
  project,
  className = "",
  priority = false,
  allowVideo = false,
}: ProjectMediaProps) {
  return (
    <ProjectMediaContent
      key={`${project.slug}-${project.coverImage}-${project.previewVideo ?? ""}`}
      project={project}
      className={className}
      priority={priority}
      allowVideo={allowVideo}
    />
  );
}

function ProjectMediaContent({
  project,
  className = "",
  priority = false,
  allowVideo = false,
}: ProjectMediaProps) {
  const [imageFailed, setImageFailed] =
    useState(false);

  const [videoFailed, setVideoFailed] =
    useState(false);

  const hasImage =
    Boolean(project.coverImage) &&
    !project.coverImage.includes("placeholder") &&
    !imageFailed;

  const hasVideo =
    allowVideo &&
    Boolean(project.previewVideo) &&
    !videoFailed;

  const Icon =
    project.category === "farmland"
      ? Trees
      : project.category === "mixed-use"
        ? Map
        : Building2;

  return (
    <div
      className={`relative isolate h-full w-full overflow-hidden bg-primary ${className}`}
    >

      {/* Future video preview */}

      {hasVideo ? (
        <video
          src={project.previewVideo}
          poster={
            hasImage
              ? project.coverImage
              : undefined
          }
          controls
          playsInline
          preload="none"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label={`${project.title} video preview`}
        />
      ) : hasImage ? (

        /* Future project image */

        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setImageFailed(true)}
          className="object-cover"
        />

      ) : (

        /* Architectural placeholder */

        <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[#222624] p-5 text-center">

          {/* Background grid */}

          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#C5A572_1px,transparent_1px),linear-gradient(to_bottom,#C5A572_1px,transparent_1px)] bg-size-[35px_35px]"
          />

          {/* Architectural frames */}

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-brand-gold/10"
          />

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-brand-gold/15"
          />

          {/* Reference number */}

          <div className="absolute left-4 top-4 flex items-center gap-2">

            <Crosshair
              size={14}
              className="text-brand-gold/60"
            />

            <span className="font-mono text-[10px] tracking-widest text-brand-gold/60">
              PROJECT / {project.id}
            </span>

          </div>

          {/* Central icon */}

          <div className="relative flex size-20 items-center justify-center rounded-full border border-brand-gold/25 bg-primary/80">

            <Icon
              size={32}
              strokeWidth={1.1}
              className="text-brand-gold/70"
            />

          </div>

          <p className="relative mt-5 max-w-xs font-heading text-lg font-medium text-white/70">

            {project.title}

          </p>

          <span className="relative mt-2 text-[9px] uppercase tracking-[0.2em] text-white/40">

            Project media coming soon

          </span>

          <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-white/30">

            AYRA / ATLAS

          </div>

        </div>

      )}

    </div>
  );
}
