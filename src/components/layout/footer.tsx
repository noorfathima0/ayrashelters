
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { label: "Discover Ayra", href: "/discover" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Project Atlas", href: "/projects" },
  { label: "The Ayra Method", href: "/our-method" },
  { label: "Contact Us", href: "/contact" },
];

function XBrandIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.492h2.039L6.488 3.24H4.3z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: siteConfig.social.facebook,
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: FaLinkedinIn,
  },
  {
    label: "YouTube",
    href: siteConfig.social.youtube,
    icon: FaYoutube,
  },
  {
    label : "X",
    href: siteConfig.social.x,
    icon: XBrandIcon,
  }
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-primary text-white">
      <Container>
        {/* Top CTA */}
        <div className="grid gap-5 border-b border-white/15 py-8 lg:grid-cols-[1fr_auto] lg:items-end lg:py-12">
          <div>
            <p className="text-eyebrow mb-6 text-accent">
              Your vision. Our expertise.
            </p>

            <h2 className="font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight">
              Great things begin
              <br className="hidden md:block" />
              with a conversation.
            </h2>
          </div>

          <Button
            href="/contact"
            variant="secondary"
            size="lg"
            arrow
            className="w-fit"
          >
            Start a Conversation
          </Button>
        </div>

        {/* Main footer */}
        <div className="grid gap-7 py-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:py-10">
          {/* Brand */}
          <div>
            <Logo dark />

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              Building beyond boundaries through thoughtful
              design, quality construction and system-driven
              development.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks
                .filter((social) => Boolean(social.href))
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-primary"
                  >
                    <social.icon size={17} />
                  </a>
                ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-eyebrow mb-6 text-white/50">
              Explore
            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col gap-3"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
                >
                  {item.label}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-eyebrow mb-6 text-white/50">
              Get in Touch
            </h3>

            <div className="space-y-4 text-sm text-white/75">
              {siteConfig.contact.address && (
                <address className="not-italic leading-relaxed">
                  {siteConfig.contact.address}
                </address>
              )}

              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="block hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              )}

              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="block break-all hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              )}

              {siteConfig.contact.whatsapp && (
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-white"
                >
                  WhatsApp: +91 87787 85266
                </a>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-b border-accent pb-1 text-white"
              >
                Contact our team
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 py-4 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Ayra Shelters. All rights reserved.
          </p>

          <Link
            href="/privacy-policy"
            className="hover:text-white"
          >
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions">
            Terms & Conditions
          </Link>

          <a
            href="#top"
            className="flex w-fit items-center gap-2 hover:text-white"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
