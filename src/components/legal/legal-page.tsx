import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import type { LegalDocument } from "@/data/legal";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function LegalPage({
  document,
  children,
}: {
  document: LegalDocument;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero
        index="16"
        eyebrow="Legal"
        title={document.title}
        description={document.description}
        breadcrumbs={[{ label: document.title }]}
        meta={[
          { label: "Updated", value: document.updated },
          { label: "Applies to", value: "sable.studio and our services" },
          { label: "Entity", value: "Sable Creative Studio (Pvt.) Ltd." },
          { label: "Jurisdiction", value: "Pakistan" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-14 sm:py-18 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">
                  On this page
                </p>
                <nav aria-label="Document contents" className="mt-4">
                  <ol className="space-y-2 text-xs">
                    {document.sections.map((section, index) => (
                      <li key={section.title}>
                        <a
                          href={`#${slugify(section.title)}`}
                          className="flex gap-2 text-muted transition-colors hover:text-ink"
                        >
                          <span className="text-[0.55rem]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-muted">
                  Questions about this document?
                  <br />
                  <a
                    href="mailto:hello@jawadiftikhar.com?subject=Legal%20question"
                    className="text-ink underline underline-offset-2"
                  >
                    hello@jawadiftikhar.com
                  </a>
                </div>
                <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                  <Link href="/privacy" className="hover:text-ink">Privacy policy</Link>
                  <Link href="/terms" className="hover:text-ink">Terms & conditions</Link>
                  <Link href="/cookies" className="hover:text-ink">Cookie policy</Link>
                </div>
              </div>
            </aside>

            <article className="min-w-0 max-w-3xl lg:col-span-8 lg:col-start-5">
              <div className="border-b border-line pb-8">
                {document.intro.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-4 text-base leading-relaxed text-muted last:mb-0 last:font-display last:text-xl last:leading-snug last:tracking-[-0.02em] last:text-ink sm:last:text-2xl"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {document.sections.map((section, index) => (
                <section
                  key={section.title}
                  id={slugify(section.title)}
                  className="scroll-mt-28 border-b border-line py-8 last:border-b-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-2 text-[0.55rem] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="font-display text-xl tracking-[-0.035em] sm:text-2xl">
                        {section.title}
                      </h2>
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-sm leading-[1.8] text-muted">
                          {paragraph}
                        </p>
                      ))}
                      {section.list ? (
                        <ul className="mt-4 space-y-2.5">
                          {section.list.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                              <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </section>
              ))}

              {children}
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell flex flex-col gap-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl tracking-[-0.03em]">
            A real question deserves a real answer.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.1em] uppercase hover:text-electric"
          >
            Contact the studio
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </section>
    </>
  );
}
