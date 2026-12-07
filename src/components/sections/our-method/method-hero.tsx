
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import {
  ArrowDown,
  ArrowDownRight,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import {
  methodTransformations,
} from "@/data/method-transformations";

const totalStages = methodTransformations.length;

export function MethodHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeStage = methodTransformations[activeIndex];

  // Respect the visitor's motion preferences.

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setReducedMotion(mediaQuery.matches);
    }

    updatePreference();

    mediaQuery.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  // Calculate the active stage from scroll progress.

  useEffect(() => {
    if (reducedMotion) return;

    let frameId = 0;

    function updateProgress() {
      const section = sectionRef.current;
      const sticky = stickyRef.current;

      if (!section || !sticky) return;

      const rect = section.getBoundingClientRect();

      const scrollableDistance =
        section.offsetHeight - sticky.offsetHeight;

      if (scrollableDistance <= 0) return;

      const stickyTop =
        parseFloat(
          window.getComputedStyle(sticky).top
        ) || 0;

      const rawProgress =
        (stickyTop - rect.top) / scrollableDistance;

      const normalizedProgress = Math.min(
        Math.max(rawProgress, 0),
        1
      );

      const nextIndex = Math.min(
        Math.floor(normalizedProgress * totalStages),
        totalStages - 1
      );

      setProgress(normalizedProgress);
      setActiveIndex(nextIndex);
    }

    function handleScroll() {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        updateProgress();
        frameId = 0;
      });
    }

    updateProgress();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [reducedMotion]);

  // Navigate directly to a transformation stage.

  function navigateToStage(index: number) {
    const section = sectionRef.current;
    const sticky = stickyRef.current;

    if (!section || !sticky) return;

    const stickyTop =
      parseFloat(
        window.getComputedStyle(sticky).top
      ) || 0;

    const sectionTop =
      window.scrollY +
      section.getBoundingClientRect().top;

    const scrollableDistance =
      section.offsetHeight - sticky.offsetHeight;

    const targetProgress =
      index === 0
        ? 0
        : (index + 0.1) / totalStages;

    window.scrollTo({
      top:
        sectionTop -
        stickyTop +
        scrollableDistance * targetProgress,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  // Continue to the next stage or next section.

  function handleContinue() {
    if (activeIndex < totalStages - 1) {
      navigateToStage(activeIndex + 1);
      return;
    }

    document
      .getElementById("ayra-framework")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
      });
  }

  // Dynamic theme variables.

  const themeStyles = {
    "--method-background": activeStage.background,
    "--method-foreground": activeStage.foreground,
    "--method-accent": activeStage.accent,
  } as CSSProperties;

  // Static alternative for reduced-motion visitors.

  if (reducedMotion) {
    return (
      <section
        aria-labelledby="method-static-heading"
        className="bg-primary py-16 text-white md:py-24"
      >
        <Container>

          <p className="text-eyebrow text-brand-gold">
            The Ayra Method
          </p>

          <h1
            id="method-static-heading"
            className="mt-6 font-heading text-4xl tracking-tight md:text-6xl"
          >
            From idea to reality.
          </h1>

          <div className="mt-12 divide-y divide-white/20">

            {methodTransformations.map((stage) => (
              <article
                key={stage.id}
                className="grid gap-4 py-8 md:grid-cols-[1fr_1fr]"
              >
                <div>
                  <span className="font-mono text-xs text-brand-gold">
                    {stage.id}
                  </span>

                  <h2 className="mt-2 font-heading text-4xl md:text-6xl">
                    {stage.title}
                  </h2>
                </div>

                <div>
                  <h3 className="text-lg font-medium">
                    {stage.statement}
                  </h3>

                  <p className="mt-3 max-w-lg leading-relaxed text-white/70">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}

          </div>

          <a
            href="#ayra-framework"
            className="mt-8 inline-flex items-center gap-3 text-brand-gold"
          >
            Explore Our Method
            <ArrowDown size={18} />
          </a>

        </Container>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="The Ayra Method"
      className="method-scroll-section relative"
    >

      {/* Pinned hero viewport */}

      <div
        ref={stickyRef}
        style={themeStyles}
        className="method-sticky-viewport sticky isolate flex flex-col overflow-hidden"
      >

        {/* Accessible page heading */}

        <h1 className="sr-only">
          The Ayra Method — From Idea to Reality
        </h1>

        {/* Background texture */}

        <div
          aria-hidden="true"
          className="method-background-grid pointer-events-none absolute inset-0 -z-10"
        />

        {/* Large decorative stage number */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
        >
          <span
            key={`number-${activeStage.id}`}
            className="method-ghost-number font-heading font-semibold leading-none tracking--0.1em"
          >
            {activeStage.id}
          </span>
        </div>

        <Container className="flex min-h-0 flex-1 flex-col">

          {/* Top section identification */}

          <header className="method-header flex items-center justify-between gap-4 py-5 md:py-7">

            <div className="flex min-w-0 items-center gap-3">

              <Crosshair
                size={18}
                strokeWidth={1.3}
                aria-hidden="true"
                className="method-accent shrink-0"
              />

              <span className="text-[10px] font-medium uppercase tracking-[0.2em] md:text-xs">
                The Ayra Method
              </span>

            </div>

            <span className="method-muted shrink-0 font-mono text-[9px] tracking-widest sm:text-xs">
              01 / OUR APPROACH
            </span>

          </header>

          {/* Central transformation experience */}

          <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center py-8 text-center md:py-12">

            <div
              key={activeStage.id}
              className="method-stage-content w-full min-w-0"
            >

              {/* Stage counter */}

              <div className="method-counter-enter mb-5 flex items-center justify-center gap-4 md:mb-8">

                <span className="method-accent h-px w-8 bg-current md:w-12" />

                <span className="method-accent font-mono text-xs tracking-[0.25em] md:text-sm">
                  {activeStage.id}
                  {" / "}
                  {String(totalStages).padStart(2, "0")}
                </span>

                <span className="method-accent h-px w-8 bg-current md:w-12" />

              </div>

              {/* Main kinetic typography */}

              <div className="overflow-hidden py-2 md:py-4">

                <h2 className="method-stage-word font-heading font-semibold">
                  {activeStage.title}
                </h2>

              </div>

              {/* Supporting statement */}

              <div className="method-statement-enter mx-auto mt-5 max-w-3xl px-2 md:mt-8">

                <p className="font-heading text-[clamp(1.25rem,2.6vw,2.5rem)] font-medium leading-tight tracking-tight">
                  {activeStage.statement}
                </p>

                <p className="method-muted mx-auto mt-4 hidden max-w-lg text-sm leading-relaxed sm:block md:text-base">
                  {activeStage.description}
                </p>

              </div>

            </div>

            {/* Decorative corner labels */}

            <div
              aria-hidden="true"
              className="method-muted absolute bottom-8 left-0 hidden font-mono text-[10px] tracking-widest xl:block"
            >
              AYRA / SYSTEMS
            </div>

            <div
              aria-hidden="true"
              className="method-muted absolute bottom-8 right-0 hidden font-mono text-[10px] tracking-widest xl:block"
            >
              FORM / PURPOSE
            </div>

          </div>

          {/* Bottom navigation */}

          <div className="pb-5 md:pb-8">

            {/* Continuous scroll progress */}

            <div
              aria-hidden="true"
              className="method-progress-track mb-5 h-px w-full overflow-hidden"
            >
              <div
                className="method-progress-fill h-full w-full origin-left"
                style={{
                  transform: `scaleX(${progress})`,
                }}
              />
            </div>

            {/* Stage navigation */}

            <nav
              aria-label="Transformation stages"
              className="grid grid-cols-5 gap-2 md:gap-5"
            >

              {methodTransformations.map((stage, index) => {
                const isActive = index === activeIndex;
                const isComplete = index < activeIndex;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => navigateToStage(index)}
                    aria-label={`Go to stage ${stage.id}: ${stage.title}`}
                    aria-current={isActive ? "step" : undefined}
                    className="method-stage-button group min-w-0 cursor-pointer py-2 text-left"
                  >

                    <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">

                      <span className="method-muted font-mono text-[9px] md:text-xs">
                        {stage.id}
                      </span>

                      <span
                        className={`
                          truncate text-[9px] font-semibold
                          tracking-wide sm:text-xs md:text-sm
                          ${
                            isActive
                              ? "method-accent"
                              : "method-muted"
                          }
                        `}
                      >
                        {stage.title.replace(".", "")}
                      </span>

                    </div>

                    <div
                      className={`
                        mt-3 h-0.5 w-full
                        transition-colors duration-500
                        ${
                          isActive || isComplete
                            ? "method-progress-fill"
                            : "method-progress-track"
                        }
                      `}
                    />

                  </button>
                );
              })}

            </nav>

            {/* Bottom interaction hint */}

            <div className="mt-5 flex items-center justify-between gap-4 md:mt-7">

              <span className="method-muted hidden text-[10px] uppercase tracking-[0.2em] md:block">
                From intention to impact
              </span>

              <button
                type="button"
                onClick={handleContinue}
                className="method-stage-button group mx-auto flex cursor-pointer items-center gap-3 md:mx-0"
              >

                <span className="text-[10px] font-medium uppercase tracking-[0.2em]">

                  {activeIndex === totalStages - 1
                    ? "Discover Our Method"
                    : "Scroll to Explore"}

                </span>

                <ArrowDown
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="method-accent transition-transform group-hover:translate-y-1"
                />

              </button>

              <ArrowDownRight
                size={20}
                strokeWidth={1}
                aria-hidden="true"
                className="method-muted hidden md:block"
              />

            </div>

          </div>

        </Container>

      </div>

    </section>
  );
}
