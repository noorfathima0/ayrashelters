"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = siteConfig.navigation.filter(
    (item) => item.href !== "/contact"
  );

  // Only the Home page (/) has the transparent full-bleed Hero at the top.
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      // When scrolled past a small threshold (e.g. 50px), turn solid.
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  function isActive(href: string) {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  // Transparent only if on the home page, at the top, and the mobile menu is closed.
  const isTransparent = isHomePage && !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        isTransparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-background/95 shadow-sm backdrop-blur-xl"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-8",
            "transition-all duration-300",
            scrolled ? "h-16 lg:h-18" : "h-18 lg:h-22"
          )}
        >
          {/* Brand */}
          <div
            className={cn(
              "transition-all duration-300 flex items-center",
              // If your Logo relies on currentColor, it'll turn white. 
              // If it's hardcoded, this wrapper won't change the SVG fill, 
              // you may need to pass an `inverted` prop to your Logo component.
              isTransparent ? "text-white" : "text-primary"
            )}
          >
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive(item.href) ? "page" : undefined
                }
                className={cn(
                  "group relative py-2 text-sm font-medium",
                  "transition-colors duration-300",
                  isTransparent
                    ? isActive(item.href)
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                    : isActive(item.href)
                      ? "text-primary"
                      : "text-secondary hover:text-primary"
                )}
              >
                {item.label}

                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px",
                    "transition-all duration-300",
                    isTransparent ? "bg-white" : "bg-accent-dark",
                    isActive(item.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <div
              className={cn(
                "transition-all duration-300",
                // In transparent mode, force the Button to be white with black text.
                isTransparent && "[&_a]:bg-white [&_a]:text-black [&_a:hover]:bg-white/90"
              )}
            >
              <Button href="/contact" arrow>
                Let&apos;s Build
              </Button>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "flex size-11 items-center justify-center rounded-button lg:hidden transition-colors duration-300",
              isTransparent
                ? "border-white/40 text-white"
                : "border-border text-primary"
            )}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="absolute left-0 top-full w-full max-h-[80dvh] overflow-y-auto border-b border-border bg-background shadow-lg lg:hidden"
          >
            <Container className="py-8">
              <p className="text-eyebrow text-accent-dark mb-6">
                Explore Ayra
              </p>

              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    isActive(item.href) ? "page" : undefined
                  }
                  className="group flex items-center justify-between border-b border-border py-5"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-accent-dark">
                      0{index + 1}
                    </span>

                    <span className="font-heading text-2xl font-semibold">
                      {item.label}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-secondary"
                  />
                </Link>
              ))}

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-8 flex items-center justify-between rounded-button bg-primary px-6 py-4 text-white"
              >
                Let&apos;s Build Together
                <ArrowUpRight size={20} />
              </Link>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}