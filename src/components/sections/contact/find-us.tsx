import {
  ArrowUpRight,
  Navigation,
  MapPin,
  CalendarDays,
  Crosshair,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

import {
  contactDetails,
  createWhatsAppLink,
} from "@/data/contact";

import {
  LocationIllustration,
} from "@/components/sections/contact/location-illustration";

export function FindUs() {
  const { address } = contactDetails;

  const fullAddress = [
    contactDetails.company,
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postalCode,
    address.country,
  ].join(", ");

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

  const visitUrl = createWhatsAppLink(
    "Hello Ayra Shelters, I would like to arrange a visit to your Mysore office. Please let me know a convenient date and time."
  );

  return (
    <Section
      id="find-us"
      className="relative isolate scroll-mt-24 overflow-hidden bg-#E7E3DC"
    >
      <Container>
        {/* Section identification */}
        <div className="flex items-center justify-between gap-4 border-y border-primary/15 py-5">
          <div className="flex items-center gap-3">
            <span className="size-2 shrink-0 bg-accent-dark" />
            <span className="text-eyebrow text-accent-dark">
              Find Us
            </span>
          </div>
          <span className="shrink-0 text-[10px] tracking-widest text-secondary sm:text-xs">
            03 / OUR LOCATION
          </span>
        </div>

        {/* Editorial introduction - kept large heading */}
        <div className="grid items-end gap-7 py-12 md:py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-accent-dark">
              A place to begin
            </p>
            <h2 className="font-heading text-[clamp(2.5rem,5.5vw,6rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-primary">
              Every conversation
              <span className="block text-accent-dark">
                has a starting point.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-secondary md:text-base lg:justify-self-end">
            Some possibilities are best explored
            in person. Connect with our team and
            arrange a visit to discuss what comes next.
          </p>
        </div>

        {/* Location experience */}
        <div className="grid overflow-hidden rounded-card border border-primary/10 lg:grid-cols-[1.15fr_0.85fr]">
          
          {/* Architectural illustration */}
          <LocationIllustration />

          {/* Office information - reduced padding and spacing */}
          <div className="relative isolate flex min-w-0 flex-col overflow-hidden bg-primary p-6 text-white md:p-8">
            
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 -z-10 size-96 rounded-full border border-white/5"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 -z-10 size-72 rounded-full border border-white/5"
            />

            {/* Office identification */}
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div className="flex items-center gap-3">
                <Crosshair size={16} strokeWidth={1.4} className="text-brand-gold" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                  Our Office
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-widest text-white/40">
                REF / 01
              </span>
            </div>

            {/* Location heading - reduced city text size */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-gold">
                Ayra Shelters
              </p>
              <h3 className="mt-2 font-heading text-4xl font-medium leading-none tracking-[-0.06em] md:text-5xl">
                {address.city}
                <span className="text-brand-gold">.</span>
              </h3>
              <p className="mt-3 text-sm text-white/60">
                {address.state}, {address.country}
              </p>
            </div>

            {/* Office address - tighter padding and leading */}
            <div className="mt-6 flex gap-3 border-y border-white/15 py-5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-brand-gold/30">
                <MapPin size={18} strokeWidth={1.4} className="text-brand-gold" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-brand-gold">
                  Office Address
                </p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-white/75">
                  {address.line1}
                  <span className="block">{address.line2}</span>
                  <span className="block">{address.city}, {address.state}</span>
                  <span className="block">{address.postalCode}, {address.country}</span>
                </address>
              </div>
            </div>

            {/* Navigation actions - reduced button heights */}
            <div className="mt-auto space-y-2.5 pt-6">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-12 items-center justify-between gap-4 rounded-button bg-brand-gold px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-white"
              >
                <span className="flex items-center gap-2.5">
                  <Navigation size={16} strokeWidth={1.6} />
                  Get Directions
                </span>
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-12 items-center justify-between gap-4 rounded-button border border-white/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                <span className="flex items-center gap-2.5">
                  <CalendarDays size={16} strokeWidth={1.5} />
                  Plan a Visit
                </span>
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <p className="pt-1 text-[10px] leading-relaxed text-white/45">
                Please connect with our team to confirm availability before visiting.
              </p>
            </div>
          </div>
        </div>

        {/* Closing brand statement - kept same */}
        <div className="mt-10 flex flex-col justify-between gap-5 border-y border-primary/15 py-7 md:flex-row md:items-center">
          <div>
            <p className="font-heading text-xl font-medium tracking-tight text-primary">
              Meaningful connections. Lasting possibilities.
            </p>
            <p className="mt-2 text-sm text-secondary">
              We look forward to hearing from you.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-accent-dark">
            Building Beyond Boundaries.
          </span>
        </div>
      </Container>
    </Section>
  );
}