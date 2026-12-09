import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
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
        
        {/* Background Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] bg-[linear-gradient(to_right,#171A19_1px,transparent_1px),linear-gradient(to_bottom,#171A19_1px,transparent_1px)] bg-[length:80px_80px]"
        />

        <Container>
          {/* Document reference */}
          <div className="flex items-center justify-between gap-3 border-y border-border py-3 sm:gap-4 sm:py-4">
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
          {/* ✅ Reduced padding drastically from py-14 md:py-20 lg:py-24 */}
          <div className="relative py-10 md:py-14 lg:py-16">
            
            {/* Ghost number */}
            <div
              aria-hidden="true"
              className="legal-ghost-number pointer-events-none absolute right-0 top-1/2 -z-10 hidden -translate-y-1/2 font-heading text-[16rem] font-semibold leading-none text-border/40 lg:block"
            >
              {document.reference}
            </div>

            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <FileText size={16} strokeWidth={1.4} className="text-accent-dark sm:size-[18px]" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-accent-dark">
                Official Website Information
              </span>
            </div>

            {/* ✅ Reduced max heading size from 9rem to 6rem */}
            <h1 className="legal-heading-enter font-heading text-[clamp(2.5rem,6vw,6rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-primary text-balance">
              {document.title}
              <span className="block text-accent-dark">
                {document.accent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-secondary sm:text-base md:text-lg">
              {document.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-secondary sm:mt-8 sm:gap-4">
              <span className="flex items-center gap-2">
                <Crosshair size={14} className="text-accent-dark sm:size-[15px]" />
                Ayra Shelters
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span>{document.sections.length} Sections</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Main document workspace */}
      <section className="py-10 md:py-16">
        <Container>
          {/* ✅ Adjusted grid to give content a bit more room */}
          <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-16">
            
            {/* Desktop table of contents */}
            <aside className="hidden lg:sticky lg:top-24 lg:block">
              {/* ✅ Reduced padding and fixed invalid background hex syntax */}
              <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto border border-border bg-[#E7E3DC]/40 p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent-dark">
                  In this document
                </p>

                <nav aria-label="Document contents" className="mt-4">
                  {document.sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 border-b border-border py-2.5 text-xs leading-relaxed text-secondary transition-colors last:border-b-0 hover:text-primary"
                    >
                      <span className="shrink-0 font-mono text-[10px] text-accent-dark">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{section.title}</span>
                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </a>
                  ))}
                </nav>

                <a
                  href="#legal-document-top"
                  className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs font-medium text-accent-dark"
                >
                  Back to top
                  <ArrowUp size={14} />
                </a>
              </div>
            </aside>

            {/* Mobile table of contents */}
            {/* ✅ Fixed invalid background hex syntax */}
            <details className="group border border-border bg-[#E7E3DC]/40 p-4 sm:p-5 lg:hidden">
              <summary className="cursor-pointer text-sm font-medium text-primary">
                In this document
              </summary>
              <nav aria-label="Mobile document contents" className="mt-3">
                {document.sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-3 border-b border-border py-2.5 text-xs text-secondary last:border-b-0"
                  >
                    <span className="font-mono text-accent-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>
            </details>

            {/* Document content */}
            <article className="min-w-0">
              {document.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  // ✅ Reduced vertical spacing between sections
                  className="scroll-mt-24 border-b border-border py-8 first:pt-0 md:py-10"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-widest text-accent-dark sm:text-xs">
                      SECTION / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-border" />
                  </div>

                  <h2
                    id={`${section.id}-heading`}
                    className="font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] text-primary sm:text-3xl md:text-4xl"
                  >
                    {section.title}
                  </h2>

                  <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="max-w-3xl break-words text-sm leading-relaxed text-secondary sm:text-[15px] sm:leading-[1.8] md:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {section.points && (
                    <ul className="mt-5 space-y-2.5">
                      {section.points.map((point, pointIndex) => (
                        <li
                          key={pointIndex}
                          className="flex items-start gap-3 border border-border bg-white/50 px-4 py-3 text-[13px] leading-relaxed text-secondary sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 bg-accent-dark"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Related legal document */}
              <Link
                href={relatedDocument.href}
                className="group mt-8 flex items-center justify-between gap-4 border border-border p-5 transition-colors hover:border-accent-dark sm:gap-5 sm:p-6 md:p-8"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-accent-dark">
                    Related Document
                  </p>
                  <p className="mt-2 font-heading text-lg font-medium text-primary sm:mt-3 sm:text-xl md:text-2xl">
                    {relatedDocument.title}
                  </p>
                </div>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-accent-dark transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-[24px]"
                />
              </Link>
            </article>
          </div>
        </Container>
      </section>

      {/* Legal support CTA */}
      <section className="bg-primary py-10 text-white md:py-14">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                We&apos;re here to help
              </p>
              <h2 className="mt-3 font-heading text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
                Need further clarification?
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60 sm:text-[15px]">
                Connect with our team if you have questions about the information provided on this page.
              </p>
            </div>

            <a
              href={contactDetails.email.href}
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-2.5 rounded-button border border-brand-gold px-5 py-3 text-sm font-medium text-brand-gold transition-colors hover:bg-brand-gold hover:text-primary sm:gap-3 sm:px-6 sm:py-3.5"
            >
              <Mail size={17} />
              Contact Our Team
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}