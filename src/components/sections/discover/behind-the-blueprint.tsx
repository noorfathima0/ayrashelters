import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { blueprintStories } from "@/data/blueprint";
import { cn } from "@/lib/utils";

// ✅ Reduced the stagger effect (was 0/16/32, now 0/8/16)
const columnOffsets = [
  "lg:mt-0",
  "lg:mt-8",
  "lg:mt-16",
];

export function BehindTheBlueprint() {
  return (
    <Section
      id="behind-the-blueprint"
      // ✅ Fixed invalid background class & reduced default section padding
      className="overflow-hidden bg-[#E7E3DC] py-10 md:py-14"
    >
      <Container>
        {/* Section label */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-primary/15 pb-3 sm:mb-6 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Behind the Blueprint
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            05 / BEHIND THE SCENES
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="grid gap-5 md:grid-cols-2 md:items-end md:gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div>
            <p className="mb-3 text-eyebrow text-accent-dark sm:mb-4">
              The unseen foundation
            </p>
            <h2 className="heading-section">
              Beyond what
              <span className="block text-accent-dark">you see.</span>
            </h2>
          </div>

          <div className="max-w-md md:justify-self-end">
            <p className="font-heading text-lg font-medium leading-snug tracking-tight sm:text-xl md:text-2xl">
              Every space tells a story.
              <span className="block">Behind it is another.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-secondary sm:mt-4 sm:text-base">
              Discover the people, processes and attention to detail that
              shape the thinking behind Ayra Shelters.
            </p>
          </div>
        </div>

        {/* Staggered photographic stories */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 md:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {blueprintStories.map((story, index) => (
            <article
              key={story.id}
              className={cn("group min-w-0", columnOffsets[index])}
            >
              {/* Image container */}
              <figure>
                {/* ✅ Changed from aspect-4/5 to aspect-4/3 to massively reduce height */}
                <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-primary">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />

                  {/* Image gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/10"
                  />

                  {/* Architectural frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-white/25 transition-colors duration-500 group-hover:border-white/60 sm:inset-4"
                  />

                  {/* Image overlay numbering */}
                  <div className="absolute bottom-5 left-5 text-white sm:bottom-6 sm:left-6">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                      Behind the Blueprint
                    </p>
                    <p className="mt-1 font-heading text-3xl font-medium tracking-tighter sm:mt-2 sm:text-4xl">
                      {story.id}
                      <span className="text-brand-gold">.</span>
                    </p>
                  </div>
                </div>

                {/* Image caption */}
                <figcaption className="mt-3 flex items-center justify-between border-b border-primary/15 pb-3 sm:mt-4 sm:pb-4">
                  <span className="text-eyebrow text-accent-dark">
                    {story.id} / {story.label}
                  </span>
                  <span className="shrink-0 text-[10px] uppercase tracking-widest text-secondary">
                    Ayra
                  </span>
                </figcaption>
              </figure>

              {/* Story content */}
              <div className="pt-4 sm:pt-5">
                <h3 className="max-w-xs font-heading text-xl font-semibold leading-tight tracking-[-0.04em] sm:text-2xl">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary sm:mt-3 sm:text-[15px]">
                  {story.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-10 bg-accent-dark transition-all duration-500 group-hover:w-20 sm:mt-5"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Closing editorial statement */}
        <div className="mt-10 grid gap-4 border-t border-primary/15 pt-6 sm:mt-12 sm:pt-8 md:grid-cols-[1fr_2fr] md:items-center lg:mt-16">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">
              The unseen foundation
            </span>
          </div>
          <p className="font-heading text-xl font-medium tracking-tight sm:text-2xl md:text-right md:text-3xl">
            Great spaces are
            <span className="text-accent-dark"> never accidental.</span>
          </p>
        </div>
      </Container>
    </Section>
  );
}