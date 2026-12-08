
"use client";

import { useState } from "react";

import { AtlasHero } from "@/components/sections/projects/atlas-hero";
import { ProjectLeadGeneration } from "@/components/sections/projects/project-lead-generation";

import {
  PortfolioAtAGlance,
  type ProjectFilter,
} from "@/components/sections/projects/portfolio-at-a-glance";

import { ProjectExplorer } from "@/components/sections/projects/project-explorer";

import type { Project } from "@/types/project";

export function ProjectAtlasExperience() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("all");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  function openProject(project: Project) {
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
  }

  return (
    <>

      {/* 01 — Cinematic Hero */}

      <AtlasHero
        onProjectSelect={openProject}
      />

      {/* 02 — Portfolio Statistics */}

      <PortfolioAtAGlance
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* 03 — Project Explorer */}

      <ProjectExplorer
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onProjectSelect={openProject}
      />

      {/* 04 — Lead Generation */}

      <ProjectLeadGeneration /> 

      {/* 05 — Temporary Project Selection Dialog */}

      {/* Temporary project selection dialog.
          We will replace this with the full
          Project Quick View component. */}

      {selectedProject && (
        <TemporaryProjectDialog
          project={selectedProject}
          onClose={closeProject}
        />
      )}


    </>
  );
}

import { useEffect, useRef } from "react";

function TemporaryProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="temporary-project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto w-[90%] max-w-lg rounded-card border border-border bg-background p-8 text-primary backdrop:bg-black/60"
    >

      <p className="text-xs uppercase tracking-widest text-accent-dark">

        Project Selected

      </p>

      <h2
        id="temporary-project-title"
        className="mt-4 font-heading text-3xl"
      >

        {project.title}

      </h2>

      <p className="mt-3 text-sm text-secondary">

        {project.location}

      </p>

      <p className="mt-6 text-sm leading-relaxed text-secondary">

        The complete project quick-view experience
        will be integrated in the next development step.

      </p>

      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="mt-7 rounded-button bg-primary px-6 py-3 text-sm text-white"
      >

        Close Preview

      </button>

    </dialog>
  );
}
