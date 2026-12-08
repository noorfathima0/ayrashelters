
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  X,
  MapPin,
  ArrowUpRight,
  Download,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Project } from "@/types/project";

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDialog({
  project,
  onClose,
}: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const gallery = project.gallery.length
    ? project.gallery
    : [project.coverImage];

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const enquiryUrl = getWhatsAppUrl(
    `Hello Ayra Shelters, I would like to know more about ${project.title}. Please share the project details.`
  );

  function nextImage() {
    setImageIndex((index) => (index + 1) % gallery.length);
  }

  function previousImage() {
    setImageIndex(
      (index) => (index - 1 + gallery.length) % gallery.length
    );
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-24px)]
        max-w-5xl overflow-y-auto
        rounded-card bg-background text-primary
        backdrop:bg-black/75
        backdrop:backdrop-blur-sm
      "
    >
      <div className="relative">

        {/* Close button */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="
            absolute right-4 top-4 z-20
            flex size-11 items-center justify-center
            rounded-full bg-black/60 text-white
            backdrop-blur-md hover:bg-black
          "
        >
          <X size={21} />
        </button>

        {/* Image gallery */}

        <div className="relative aspect-4/3 bg-primary md:aspect-16/8">

          <Image
            src={
              typeof gallery[imageIndex] === "string"
                ? gallery[imageIndex]
                : gallery[imageIndex].src
            }
            alt={`${project.title} - image ${imageIndex + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 1024px"
            className="object-cover"
          />

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
            {imageIndex + 1} / {gallery.length}
          </span>

        </div>

        {/* Project details */}

        <div className="p-6 md:p-10">

          <div className="mb-5 flex flex-wrap items-center gap-3">

            <span className="text-eyebrow text-accent-dark">
              {project.category}
            </span>

            <span className="rounded-full bg-border px-3 py-1 text-xs capitalize">
              {project.isDemo ? "Demonstration" : project.status}
            </span>

          </div>

          <h2
            id="project-dialog-title"
            className="heading-section"
          >
            {project.title}
          </h2>

          {project.location && (
            <p className="mt-3 flex items-center gap-2 text-sm text-secondary">
              <MapPin size={16} />
              {project.location}
            </p>
          )}

          <p className="mt-6 max-w-3xl text-body text-secondary">
            {project.description && (
                <p className="mt-6 max-w-3xl text-body text-secondary">
                    {project.description}
                </p>
                )}
          </p>

          {/* Optional specifications */}

          {Array.isArray(project.specifications) &&
            project.specifications.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-3">

                {project.specifications.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-secondary">
                      {item.label}
                    </p>

                    <p className="mt-1 font-heading text-lg font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>
            )}

          {/* Project actions */}

          {!project.isDemo && (
            <div className="mt-8 flex flex-wrap items-center gap-4">

              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 rounded-button bg-primary px-5 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
              </a>

              {project.brochure && (
                <a
                  href={project.brochure}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-button border border-primary px-5 py-3 text-sm font-semibold"
                >
                  <Download size={17} />
                  Download Brochure
                </a>
              )}

              {project.mapUrl && (
                <a
                  href={project.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
                >
                  View Location
                  <ArrowUpRight size={16} />
                </a>
              )}

            </div>
          )}

        </div>
      </div>
    </dialog>
  );
}
