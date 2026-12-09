import { MapPin, Crosshair } from "lucide-react";

export function LocationIllustration() {
  return (
    // ✅ Drastically reduced the min-height (from 95/125 down to 72/96)
    <div className="relative isolate flex min-h-[288px] flex-col overflow-hidden bg-[#DCD8CF] sm:min-h-[320px] md:min-h-[384px]">
      
      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)] bg-[length:32px_32px]"
      />

      {/* Abstract street layout */}
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 h-full w-full"
        aria-hidden="true"
      >
        {/* Building blocks */}
        <g fill="#CBC7BD" stroke="#BDB9AF" strokeWidth="1">
          <rect x="25" y="25" width="145" height="100" rx="4" />
          <rect x="205" y="25" width="125" height="100" rx="4" />
          <rect x="370" y="25" width="155" height="100" rx="4" />
          <rect x="565" y="25" width="205" height="100" rx="4" />
          <rect x="25" y="165" width="145" height="100" rx="4" />
          <rect x="205" y="165" width="125" height="100" rx="4" />
          <rect x="370" y="165" width="155" height="100" rx="4" />
          <rect x="565" y="165" width="205" height="100" rx="4" />
          <rect x="25" y="335" width="145" height="105" rx="4" />
          <rect x="205" y="335" width="125" height="105" rx="4" />
          <rect x="370" y="335" width="155" height="105" rx="4" />
          <rect x="565" y="335" width="205" height="105" rx="4" />
          <rect x="25" y="480" width="145" height="100" rx="4" />
          <rect x="205" y="480" width="125" height="100" rx="4" />
          <rect x="370" y="480" width="155" height="100" rx="4" />
          <rect x="565" y="480" width="205" height="100" rx="4" />
        </g>

        {/* Secondary streets */}
        <g fill="none" stroke="#F8F6F1" strokeWidth="15">
          <path d="M185 0 V600" />
          <path d="M350 0 V600" />
          <path d="M545 0 V600" />
          <path d="M0 145 H800" />
          <path d="M0 460 H800" />
        </g>

        {/* Main streets */}
        <g fill="none" stroke="#F8F6F1" strokeWidth="28">
          <path d="M0 300 H800" />
          <path d="M400 0 V600" />
        </g>

        {/* Street centre lines */}
        <g fill="none" stroke="#B5AFA3" strokeWidth="1" strokeDasharray="5 8">
          <path d="M0 300 H800" />
          <path d="M400 0 V600" />
        </g>

        {/* Decorative navigation route */}
        <path
          d="M0 460 H185 V300 H400"
          fill="none"
          stroke="#A1845C"
          strokeWidth="2"
          strokeDasharray="7 8"
          opacity="0.75"
        />
      </svg>

      {/* Map identification */}
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5 md:p-6">
        <div className="border border-primary/10 bg-background/90 px-3 py-2 backdrop-blur-sm sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-2">
            <Crosshair size={14} strokeWidth={1.4} className="text-accent-dark" />
            <span className="font-mono text-[9px] tracking-widest text-primary sm:text-[10px]">
              AYRA / LOCATION
            </span>
          </div>
          <p className="mt-1.5 text-[9px] uppercase tracking-wider text-secondary sm:text-[10px]">
            Mysore, India
          </p>
        </div>

        {/* Compass */}
        <div
          aria-hidden="true"
          className="flex size-10 flex-col items-center justify-center rounded-full border border-primary/20 bg-background/80 sm:size-12"
        >
          <span className="text-[9px] font-medium text-primary sm:text-[10px]">N</span>
          <svg width="10" height="16" viewBox="0 0 14 20" className="mt-0.5 sm:mt-1 sm:h-[20px] sm:w-[14px]">
            <path d="M7 1 L13 18 L7 14 L1 18 Z" fill="#171A19" />
          </svg>
        </div>
      </div>

      {/* Central location marker */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* ✅ Scaled down the marker and circles */}
        <div className="relative flex size-20 items-center justify-center sm:size-24 md:size-28">
          <span aria-hidden="true" className="location-marker-pulse absolute inset-0 rounded-full border border-accent-dark/50" />
          <span aria-hidden="true" className="absolute inset-2.5 rounded-full border border-accent-dark/30 sm:inset-3" />
          <span aria-hidden="true" className="absolute inset-5 rounded-full bg-accent-dark/10 sm:inset-6" />
          
          <div className="relative flex size-10 items-center justify-center rounded-full border-4 border-background bg-primary text-brand-gold shadow-xl sm:size-12 md:size-14">
            <MapPin size={20} strokeWidth={1.5} className="sm:size-[24px] md:size-[28px]" aria-hidden="true" />
          </div>
        </div>

        {/* Marker label */}
        <div className="absolute left-1/2 top-[100%] mt-2 w-max max-w-[200px] -translate-x-1/2 border border-white/10 bg-primary px-3 py-1.5 text-center shadow-lg sm:px-4 sm:py-2">
          <p className="text-[10px] font-medium tracking-[0.15em] text-white sm:text-xs">AYRA SHELTERS</p>
          <p className="mt-0.5 text-[8px] tracking-wider text-brand-gold sm:text-[9px]">MYSORE OFFICE</p>
        </div>
      </div>

      {/* Illustration footer */}
      <div className="mt-auto flex flex-wrap items-end justify-between gap-2 p-4 sm:gap-3 sm:p-5 md:p-6">
        <div>
          <p className="font-heading text-xl font-semibold tracking-tight text-primary sm:text-2xl">Mysore</p>
          <p className="mt-0.5 text-[11px] text-secondary sm:text-xs">Karnataka, India</p>
        </div>
        <span className="bg-background/90 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-secondary sm:px-2.5 sm:py-1.5 sm:text-[9px]">
          Conceptual illustration · Not to scale
        </span>
      </div>
    </div>
  );
}