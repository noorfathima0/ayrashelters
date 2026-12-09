import type { ServiceSlug } from "@/data/services";

interface ServiceBlueprintProps {
  slug: ServiceSlug;
}

function BlueprintDrawing({
  slug,
}: ServiceBlueprintProps) {
  switch (slug) {
    case "construction":
      return (
        <>
          {/* Main building elevation */}
          <path d="M100 340 V150 H270 V340 Z" />
          <path d="M270 340 V95 H420 V340 Z" />
          <path d="M420 340 V190 H500 V340 Z" />

          {/* Floor divisions */}
          <path d="M100 210 H270 M100 275 H270" />
          <path d="M270 155 H420 M270 215 H420 M270 275 H420" />

          {/* Windows */}
          <rect x="125" y="165" width="45" height="30" />
          <rect x="195" y="165" width="45" height="30" />
          <rect x="125" y="225" width="45" height="30" />
          <rect x="195" y="225" width="45" height="30" />

          <rect x="290" y="110" width="45" height="30" />
          <rect x="355" y="110" width="45" height="30" />
          <rect x="290" y="170" width="45" height="30" />
          <rect x="355" y="170" width="45" height="30" />
          <rect x="290" y="230" width="45" height="30" />
          <rect x="355" y="230" width="45" height="30" />

          {/* Entrance */}
          <path d="M310 340 V295 H380 V340" />
          <path d="M345 295 V340" />

          {/* Roof details */}
          <path d="M90 150 H280 M260 95 H430" />
          <path d="M290 95 V70 H400 V95" />

          {/* Ground */}
          <path d="M65 340 H535 M85 350 H515" />

          {/* Dimension lines */}
          <path d="M100 365 V390 M500 365 V390" />
          <path d="M100 380 H500" />
          <path d="M75 95 H55 V340 H75" />

          {/* Landscape */}
          <path d="M465 340 V290" />
          <circle cx="465" cy="265" r="25" />
        </>
      );

    case "property-documentation":
      return (
        <>
          {/* Document layers */}
          <rect x="155" y="65" width="260" height="300" />
          <path d="M155 85 H130 V385 H390 V365" />
          <path d="M415 90 H440 V345 H415" />

          {/* Document heading */}
          <rect x="190" y="100" width="190" height="30" />
          <path d="M190 155 H380 M190 175 H350" />

          {/* Property plan */}
          <rect x="190" y="200" width="110" height="95" />
          <path d="M245 200 V295 M190 245 H300" />
          <path d="M190 200 L300 295" />

          {/* Record details */}
          <path d="M320 205 H380 M320 225 H380 M320 245 H370" />

          {/* Approval symbol */}
          <circle cx="355" cy="305" r="35" />
          <circle cx="355" cy="305" r="26" />
          <path d="M340 305 L350 315 L370 292" />

          {/* Signature */}
          <path d="M190 330 Q215 300 235 330 T280 325" />
          <path d="M190 345 H280" />
        </>
      );

    case "rcc-compound-walls":
      return (
        <>
          {/* Boundary structure */}
          <rect x="80" y="155" width="440" height="170" />

          {/* Structural columns */}
          {[80, 190, 300, 410, 520].map((x) => (
            <g key={x}>
              <rect x={x - 10} y="130" width="20" height="210" />
              <rect x={x - 17} y="120" width="34" height="10" />
            </g>
          ))}

          {/* Horizontal panels */}
          <path d="M90 190 H510 M90 225 H510 M90 260 H510 M90 295 H510" />

          {/* Foundation outline */}
          <path d="M60 340 H540 M60 355 H540" />

          {/* Illustrative footing */}
          <path d="M175 340 V375 H205 V340" />
          <path d="M285 340 V375 H315 V340" />
          <path d="M395 340 V375 H425 V340" />

          {/* Dimension annotations */}
          <path d="M80 90 V110 M520 90 V110 M80 100 H520" />
          <path d="M555 130 H570 V340 H555" />
        </>
      );

    case "plotted-development":
      return (
        <>
          {/* Site boundary */}
          <path d="M90 70 H500 L530 330 L100 375 Z" />

          {/* Central road */}
          <path d="M280 70 V355 M320 70 V350" />
          <path d="M95 205 H280 M320 205 H515" />
          <path d="M95 240 H280 M320 240 H520" />

          {/* Plot divisions */}
          <path d="M185 70 V205 M90 135 H280" />
          <path d="M410 70 V205 M320 135 H510" />
          <path d="M190 240 V365 M100 300 H280" />
          <path d="M420 240 V340 M320 290 H525" />

          {/* Road markings */}
          <path d="M300 80 V345" strokeDasharray="8 8" />
          <path d="M105 222 H270 M330 222 H510" strokeDasharray="8 8" />

          {/* Landscape zones */}
          <circle cx="140" cy="330" r="15" />
          <circle cx="165" cy="345" r="10" />
          <circle cx="470" cy="315" r="12" />

          {/* North indicator */}
          <path d="M550 75 V125 M535 95 L550 75 L565 95" />
        </>
      );

    case "interiors":
      return (
        <>
          {/* Exterior floor plan */}
          <rect x="90" y="70" width="420" height="300" />
          <rect x="100" y="80" width="400" height="280" />

          {/* Internal walls */}
          <path d="M310 80 V210 H500" />
          <path d="M100 250 H245 V360" />
          <path d="M360 210 V360" />

          {/* Living room furniture */}
          <rect x="125" y="105" width="135" height="35" rx="5" />
          <rect x="125" y="140" width="35" height="65" rx="5" />
          <rect x="185" y="160" width="65" height="40" rx="8" />

          {/* Bedroom */}
          <rect x="355" y="100" width="110" height="85" rx="3" />
          <rect x="365" y="110" width="40" height="25" />
          <rect x="415" y="110" width="40" height="25" />

          {/* Dining */}
          <circle cx="300" cy="290" r="30" />
          <circle cx="300" cy="245" r="10" />
          <circle cx="300" cy="335" r="10" />
          <circle cx="255" cy="290" r="10" />
          <circle cx="345" cy="290" r="10" />

          {/* Kitchen */}
          <path d="M115 265 H225 V285 H135 V345 H115 Z" />

          {/* Bathroom */}
          <rect x="380" y="230" width="95" height="40" rx="12" />
          <circle cx="405" cy="320" r="15" />
          <rect x="445" y="305" width="30" height="30" />
        </>
      );

    case "channel-partnerships":
      return (
        <>
          {/* Network connections */}
          <path d="M300 220 L130 100 M300 220 L470 100" />
          <path d="M300 220 L110 320 M300 220 L490 320" />
          <path d="M300 220 V65 M300 220 V380" />

          {/* Central property */}
          <circle cx="300" cy="220" r="75" />
          <circle cx="300" cy="220" r="65" strokeDasharray="4 8" />

          <path d="M260 245 V200 L300 170 L340 200 V245 Z" />
          <path d="M290 245 V215 H310 V245" />

          {/* Partner nodes */}
          {[
            [130, 100],
            [470, 100],
            [110, 320],
            [490, 320],
            [300, 65],
            [300, 380],
          ].map(([x, y], index) => (
            <g key={index}>
              <circle cx={x} cy={y} r="27" />
              <circle cx={x} cy={y} r="18" />
              <path d={`M${x - 7} ${y} H${x + 7}`} />
              <path d={`M${x} ${y - 7} V${y + 7}`} />
            </g>
          ))}

          <ellipse
            cx="300"
            cy="220"
            rx="235"
            ry="170"
            strokeDasharray="5 10"
          />
        </>
      );

    case "property-investment-advisory":
      return (
        <>
          {/* Portfolio diagram */}
          <rect x="80" y="75" width="440" height="290" />

          {/* Abstract property blocks */}
          <rect x="110" y="220" width="65" height="110" />
          <rect x="195" y="170" width="65" height="160" />
          <rect x="280" y="195" width="65" height="135" />
          <rect x="365" y="125" width="65" height="205" />

          {/* Building details */}
          <path d="M120 245 H165 M120 270 H165 M120 295 H165" />
          <path d="M205 195 H250 M205 220 H250 M205 245 H250 M205 270 H250" />
          <path d="M290 220 H335 M290 245 H335 M290 270 H335" />
          <path d="M375 150 H420 M375 175 H420 M375 200 H420 M375 225 H420 M375 250 H420" />

          {/* Abstract market connections */}
          <circle cx="140" cy="130" r="24" />
          <circle cx="260" cy="110" r="24" />
          <circle cx="460" cy="100" r="24" />

          <path d="M164 130 L236 110 M284 110 L436 100" strokeDasharray="5 7" />

          {/* Baseline */}
          <path d="M100 330 H490" />
          <path d="M100 345 H490" />
        </>
      );
  }
}

export function ServiceBlueprint({
  slug,
}: ServiceBlueprintProps) {
  return (
    <svg
      // ✅ Changed viewBox height from 440 to 320 to heavily crop top/bottom dead space
      viewBox="0 0 600 320"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      {/* Reference grid */}
      {/* ✅ Adjusted height of vertical lines to match the new 320 viewBox */}
      <g
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.1"
      >
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={`vertical-${i}`}
            d={`M${i * 30} 0 V320`}
          />
        ))}

        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={`horizontal-${i}`}
            d={`M0 ${i * 30} H600`}
          />
        ))}
      </g>

      {/* Technical reference frame */}
      {/* ✅ Adjusted frame to fit nicely inside 320px height */}
      <g
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      >
        <rect
          x="25"
          y="15"
          width="550"
          height="290"
          strokeDasharray="4 8"
        />

        <path d="M15 15 H35 M25 5 V25" />
        <path d="M565 15 H585 M575 5 V25" />
        <path d="M15 305 H35 M25 295 V315" />
        <path d="M565 305 H585 M575 295 V315" />
      </g>

      {/* Service-specific illustration */}
      {/* ✅ Shifts the drawing up by 40px so it remains perfectly centered */}
      <g
        className="blueprint-drawing"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(0, -40)"
      >
        <BlueprintDrawing slug={slug} />
      </g>
    </svg>
  );
}