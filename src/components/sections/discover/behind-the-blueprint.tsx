
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { blueprintStories } from "@/data/blueprint";
import { cn } from "@/lib/utils";

const columnOffsets = [
  "lg:mt-0",
  "lg:mt-16",
  "lg:mt-32",
];

export function BehindTheBlueprint() {
  return (
    <Section
      id="behind-the-blueprint"
      className="overflow-hidden bg-#E7E3DC"
    >
      <Container>

        {/* Section label */}

        <div className="mb-12 flex items-center justify-between gap-3 border-b border-primary/15 pb-5">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-eyebrow text-accent-dark">
              Behind the Blueprint
            </span>

          </div>

          <span className="text-[10px] tracking-widest text-secondary sm:text-xs">
            05 / BEHIND THE SCENES
          </span>

        </div>

        {/* Editorial introduction */}

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">

          <div>

            <p className="mb-5 text-eyebrow text-accent-dark">
              The unseen foundation
            </p>

            <h2 className="heading-section">
              Beyond what
              <span className="block text-accent-dark">
                you see.
              </span>
            </h2>

          </div>

          <div className="max-w-md lg:justify-self-end">

            <p className="font-heading text-xl font-medium leading-snug tracking-tight md:text-2xl">
              Every space tells a story.
              <span className="block">
                Behind it is another.
              </span>
            </p>

            <p className="mt-4 text-body leading-relaxed text-secondary">
              Discover the people, processes and attention
              to detail that shape the thinking behind
              Ayra Shelters.
            </p>

          </div>

        </div>

        {/* Staggered photographic stories */}

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-8 lg:mt-20 lg:grid-cols-3 lg:gap-10">

          {blueprintStories.map((story, index) => (

            <article
              key={story.id}
              className={cn(
                "group min-w-0",
                columnOffsets[index]
              )}
            >

              {/* Image container */}

              <figure>

                <div className="relative isolate aspect-4/5 overflow-hidden rounded-card bg-primary">

                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover
                      transition-transform duration-700
                      ease-out
                      motion-safe:group-hover:scale-105
                    "
                  />

                  {/* Image gradient */}

                  <div
                    aria-hidden="true"
                    className="
                      absolute inset-0
                      bg-linear-to-t
                      from-black/60
                      via-transparent
                      to-black/10
                    "
                  />

                  {/* Architectural frame */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-4
                      border border-white/25
                      transition-colors duration-500
                      group-hover:border-white/60
                    "
                  />

                  {/* Image overlay numbering */}

                  <div className="absolute bottom-8 left-8 text-white">

                    <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">
                      Behind the Blueprint
                    </p>

                    <p className="mt-2 font-heading text-5xl font-medium tracking-tighter">
                      {story.id}
                      <span className="text-brand-gold">
                        .
                      </span>
                    </p>

                  </div>

                </div>

                {/* Image caption */}

                <figcaption className="mt-4 flex items-center justify-between border-b border-primary/15 pb-4">

                  <span className="text-eyebrow text-accent-dark">
                    {story.id} / {story.label}
                  </span>

                  <span className="text-[10px] uppercase tracking-widest text-secondary">
                    Ayra
                  </span>

                </figcaption>

              </figure>

              {/* Story content */}

              <div className="pt-6">

                <h3 className="max-w-xs font-heading text-3xl font-semibold leading-tight tracking-[-0.04em]">

                  {story.title}

                </h3>

                <p className="mt-4 text-sm leading-relaxed text-secondary md:text-base">
                  {story.description}
                </p>

                <span
                  aria-hidden="true"
                  className="
                    mt-7 block h-px w-10
                    bg-accent-dark
                    transition-all duration-500
                    group-hover:w-20
                  "
                />

              </div>

            </article>

          ))}

        </div>

        {/* Closing editorial statement */}

        <div className="mt-16 grid gap-5 border-t border-primary/15 pt-8 md:grid-cols-[1fr_2fr] md:items-center lg:mt-24">

          <div className="flex items-center gap-3">

            <span className="size-2 bg-accent-dark" />

            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              The unseen foundation
            </span>

          </div>

          <p className="font-heading text-2xl font-medium tracking-tight md:text-right md:text-3xl">
            Great spaces are
            <span className="text-accent-dark">
              {" "}never accidental.
            </span>
          </p>

        </div>

      </Container>
    </Section>
  );
}
