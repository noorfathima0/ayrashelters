"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ArrowDown,
  Pause,
  Play,
} from "lucide-react";

import type { Project } from "@/types/project";

interface AtlasHeroProps {
  onProjectSelect?: (project: Project) => void;
}

export function AtlasHero({
  onProjectSelect,
}: AtlasHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePlayback() {
      if (!video) return;

      if (motionPreference.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }

    updatePlayback();

    motionPreference.addEventListener(
      "change",
      updatePlayback
    );

    return () => {
      motionPreference.removeEventListener(
        "change",
        updatePlayback
      );
    };
  }, []);

  async function toggleVideo() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  }

  return (
    <section className="bg-background">
      
      {/* ✅ Changed to min-h-svh to fill the entire viewport height */}
      <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#171A19] text-white">
        
        {/* Background fallback */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_center,#4A5145_0%,#171A19_75%)]"
        />

        {/* Cinematic background video */}
        {!videoFailed && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setVideoFailed(true);
              setIsPlaying(false);
            }}
            className="atlas-cinematic-video absolute inset-0 -z-20 h-full w-full object-cover"
          >
            <source
              src="/videos/projects/atlas-hero.mp4"
              type="video/mp4"
            />
          </video>
        )}

        {/* Cinematic overlays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black/30"
        />

        {/* Top/Bottom Gradient for Navbar contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/20 to-black/80"
        />

        {/* Central Editorial Content */}
        {/* Added extra top padding so it naturally sits below the fixed navbar */}
        <div className="flex flex-1 items-center justify-center px-6 pt-28 pb-16 text-center md:pt-32 md:pb-20">
          <div className="mx-auto max-w-6xl">
            
            {/* Eyebrow */}
            <div className="atlas-cinematic-eyebrow mb-5 flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-brand-gold md:w-14" />
              <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-brand-gold md:text-xs">
                The Ayra Collection
              </span>
              <span className="h-px w-8 bg-brand-gold md:w-14" />
            </div>

            {/* Main heading */}
            <h1 className="font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.055em]">
              <span className="block overflow-hidden">
                <span className="atlas-cinematic-line block">
                  Beyond landscapes.
                </span>
              </span>

              <span className="block overflow-hidden">
                <span className="atlas-cinematic-line atlas-cinematic-line-delay block text-brand-gold">
                  Beyond possibilities.
                </span>
              </span>
            </h1>

            {/* Supporting description */}
            <p className="atlas-cinematic-description mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:mt-6 md:text-lg">
              Discover places, developments and
              opportunities that shape the way we
              imagine tomorrow.
            </p>

            {/* Explore CTA */}
            <div className="atlas-cinematic-action mt-8 flex justify-center">
              <a
                href="#project-explorer"
                className="group inline-flex items-center gap-4 rounded-full border border-white/50 bg-black/10 px-6 py-3.5 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-primary"
              >
                Explore Projects
                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </div>
            
          </div>
        </div>

        {/* Cinematic Footer */}
        <div className="flex items-end justify-between gap-4 px-6 pb-6 md:px-12 md:pb-8 lg:px-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/70">
              AYRA / PROJECT ATLAS
            </p>
            <p className="mt-2 text-[9px] uppercase tracking-widest text-white/60">
              Illustrative landscape footage
            </p>
          </div>

          {/* Play / Pause control */}
          {!videoFailed && (
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={
                isPlaying
                  ? "Pause background video"
                  : "Play background video"
              }
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/20 backdrop-blur-sm transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-primary"
            >
              {isPlaying ? (
                <Pause size={17} />
              ) : (
                <Play size={17} />
              )}
            </button>
          )}
        </div>

      </div>
    </section>
  );
}