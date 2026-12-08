
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
  FileText,
  Mail,
  Crosshair,
} from "lucide-react";

import { Container } from "@/components/ui/container";

import { contactDetails } from "@/data/contact";

import type { LegalDocument } from "@/data/legal";

interface LegalLayoutProps {
  document: LegalDocument;
  relatedDocument: {
    title: string;
    href: string;
  };
}

export function LegalLayout({
  document,
  relatedDocument,
}: LegalLayoutProps) {
  return (
    <main
      id="legal-document-top"
      className="bg-background"
    >

      {/* Document hero */}

      <section className="relative isolate overflow-hidden border-b border-border">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)] bg-size-[80px_80px]"
        />

        <Container>

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="py-8"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs text-secondary">

              <li>
                <Link
                  href="/"
                  className="hover:text-accent-dark"
                >
                  Home
                </Link>
              </li>

              <li aria-hidden="true">
                <ChevronRight size={13} />
              </li>

              <li aria-current="page">
                {document.title} {document.accent}
              </li>

            </ol>
          </nav>

          {/* Document reference */}

          <div className="flex items-center justify-between gap-4 border-y border-border py-5">

            <div className="flex items-center gap-3">

              <span className="size-2 shrink-0 bg-accent-dark" />

              <span className="text-eyebrow text-accent-dark">
                Legal & Transparency
              </span>

            </div>

            <span className="shrink-0 font-mono text-[10px] tracking-widest text-secondary sm:text-xs">
              DOCUMENT / {document.reference}
            </span>

          </div>

          {/* Editorial heading */}

          <div className="relative py-14 md:py-20 lg:py-24">

            <div
              aria-hidden="true"
              className="legal-ghost-number pointer-events-none absolute right-0 top-1/2 -z-10 hidden -translate-y-1/2 font-heading text-[22rem] font-semibold leading-none lg:block"
            >
              {document.reference}
            </div>

            <div className="mb-6 flex items-center gap-3">

              <FileText
                size={18}
                strokeWidth={1.4}
                className="text-accent-dark"
              />

              <span className="text-[10px] uppercase tracking-[0.25em] text-accent-dark">
                Official Website Information
              </span>

            </div>

            <h1 className="legal-heading-enter font-heading text-[clamp(3rem,9vw,9rem)] font-semibold leading-[0.95] tracking-[-0.065em] text-primary">

              {document.title}

              <span className="block text-accent-dark">
                {document.accent}
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-secondary md:text-lg">

              {document.description}

            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-secondary">

              <span className="flex items-center gap-2">

                <Crosshair
                  size={15}
                  className="text-accent-dark"
                />

                Ayra Shelters

              </span>

              <span className="hidden h-4 w-px bg-border sm:block" />

              <span>
                {document.sections.length} Sections
              </span>

            </div>

          </div>

        </Container>

      </section>

      {/* Main document workspace */}

      <section className="py-12 md:py-20">

        <Container>

          <div className="grid items-start gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[300px_minmax(0,1fr)]">

            {/* Desktop table of contents */}

            <aside className="hidden lg:sticky lg:top-28 lg:block">

              <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto border border-border bg-[#E7E3DC]/40 p-6">

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent-dark">
                  In this document
                </p>

                <nav
                  aria-label="Document contents"
                  className="mt-5"
                >

                  {document.sections.map(
                    (section, index) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="group flex items-start gap-3 border-b border-border py-3 text-xs leading-relaxed text-secondary transition-colors last:border-b-0 hover:text-primary"
                      >

                        <span className="shrink-0 font-mono text-[10px] text-accent-dark">

                          {String(index + 1).padStart(
                            2,
                            "0"
                          )}

                        </span>

                        <span className="flex-1">
                          {section.title}
                        </span>

                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                        />

                      </a>
                    )
                  )}

                </nav>

                <a
                  href="#legal-document-top"
                  className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5 text-xs font-medium text-accent-dark"
                >

                  Back to top

                  <ArrowUp size={15} />

                </a>

              </div>

            </aside>

            {/* Mobile table of contents */}

            <details className="group border border-border bg-[#E7E3DC]/40 p-5 lg:hidden">

              <summary className="cursor-pointer text-sm font-medium text-primary">

                In this document

              </summary>

              <nav
                aria-label="Mobile document contents"
                className="mt-4"
              >

                {document.sections.map(
                  (section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 border-b border-border py-3 text-xs text-secondary last:border-b-0"
                    >

                      <span className="font-mono text-accent-dark">

                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}

                      </span>

                      {section.title}

                    </a>
                  )
                )}

              </nav>

            </details>

            {/* Document content */}

            <article className="min-w-0">

              {document.sections.map(
                (section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-heading`}
                    className="scroll-mt-28 border-b border-border py-9 first:pt-0 md:py-12"
                  >

                    <div className="mb-5 flex items-center gap-4">

                      <span className="font-mono text-xs tracking-widest text-accent-dark">

                        SECTION /{" "}

                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}

                      </span>

                      <span className="h-px flex-1 bg-border" />

                    </div>

                    <h2
                      id={`${section.id}-heading`}
                      className="font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] text-primary md:text-4xl"
                    >

                      {section.title}

                    </h2>

                    <div className="mt-6 space-y-5">

                      {section.paragraphs.map(
                        (paragraph, paragraphIndex) => (
                          <p
                            key={paragraphIndex}
                            className="max-w-3xl break-words text-sm leading-[1.9] text-secondary md:text-base"
                          >

                            {paragraph}

                          </p>
                        )
                      )}

                    </div>

                    {section.points && (
                      <ul className="mt-6 space-y-3">

                        {section.points.map(
                          (point, pointIndex) => (
                            <li
                              key={pointIndex}
                              className="flex items-start gap-4 border border-border bg-white/50 px-4 py-4 text-sm leading-relaxed text-secondary md:px-5"
                            >

                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 bg-accent-dark"
                              />

                              <span>{point}</span>

                            </li>
                          )
                        )}

                      </ul>
                    )}

                  </section>
                )
              )}

              {/* Related legal document */}

              <Link
                href={relatedDocument.href}
                className="group mt-10 flex items-center justify-between gap-5 border border-border p-6 transition-colors hover:border-accent-dark md:p-8"
              >

                <div>

                  <p className="text-[10px] uppercase tracking-widest text-accent-dark">
                    Related Document
                  </p>

                  <p className="mt-3 font-heading text-xl font-medium text-primary md:text-2xl">

                    {relatedDocument.title}

                  </p>

                </div>

                <ArrowUpRight
                  size={24}
                  className="shrink-0 text-accent-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>

            </article>

          </div>

        </Container>

      </section>

      {/* Legal support CTA */}

      <section className="bg-primary py-12 text-white md:py-16">

        <Container>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>

              <p className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                We&apos;re here to help
              </p>

              <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight md:text-5xl">

                Need further clarification?

              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">

                Connect with our team if you have
                questions about the information
                provided on this page.

              </p>

            </div>

            <a
              href={contactDetails.email.href}
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-button border border-brand-gold px-6 py-4 text-sm font-medium text-brand-gold transition-colors hover:bg-brand-gold hover:text-primary"
            >

              <Mail size={18} />

              Contact Our Team

              <ArrowUpRight size={18} />

            </a>

          </div>

        </Container>

      </section>

    </main>
  );
}
