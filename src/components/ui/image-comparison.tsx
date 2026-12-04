
"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export function ImageComparison({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: ImageComparisonProps) {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="
        relative isolate aspect-4/3
        select-none overflow-hidden
        rounded-card bg-primary
      "
    >
      {/* After image */}

      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        draggable={false}
        sizes="(max-width: 1024px) 100vw, 65vw"
        className="pointer-events-none object-cover"
      />

      {/* Before image */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          draggable={false}
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover"
        />
      </div>

      {/* Before label */}

      <span
        className="
          pointer-events-none absolute left-4 top-4
          rounded-full bg-black/65 px-4 py-2
          text-[10px] font-medium uppercase
          tracking-widest text-white
          backdrop-blur-md md:left-6 md:top-6
        "
      >
        Before
      </span>

      {/* After label */}

      <span
        className="
          pointer-events-none absolute right-4 top-4
          rounded-full bg-black/65 px-4 py-2
          text-[10px] font-medium uppercase
          tracking-widest text-white
          backdrop-blur-md md:right-6 md:top-6
        "
      >
        After
      </span>

      {/* Divider and handle */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-0
          z-10 w-0.5 -translate-x-1/2 bg-white
        "
        style={{ left: `${position}%` }}
      >
        <div
          className="
            absolute left-1/2 top-1/2
            flex size-12 -translate-x-1/2
            -translate-y-1/2 items-center
            justify-center rounded-full
            bg-white text-primary shadow-lg
            md:size-14
          "
        >
          <ChevronLeft size={18} />
          <ChevronRight size={18} />
        </div>
      </div>

      {/* Accessible comparison control */}

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) =>
          setPosition(Number(event.target.value))
        }
        aria-label="Compare before and after images"
        aria-valuetext={`${position}% before image`}
        className="
          absolute inset-0 z-20 m-0
          h-full w-full cursor-ew-resize
          touch-pan-y opacity-0
        "
      />

      {/* Keyboard focus indicator */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          rounded-card ring-inset
          ring-brand-gold
          [input:focus-visible+&]:ring-4
        "
      />
    </div>
  );
}
