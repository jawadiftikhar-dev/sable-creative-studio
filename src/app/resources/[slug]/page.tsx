import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { ResourceCover } from "@/components/resources/resource-cover";
import { getResource, resources } from "@/data/resources";
import { assetPath } from "@/lib/asset-path";
import { pageMetadata, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Resource not found" };
  return pageMetadata({
    title: resource.title,
    description: resource.summary,
    path: `/resources/${resource.slug}`,
  });
}

const audiences: Record<string, string> = {
  Brand: "Founders, marketing leads and teams at the point where what they say no longer matches who they are.",
  Digital:
    "Designers, developers and product owners who want the unglamorous details to be as good as the idea.",
  Design:
    "Designers and product teams building something that needs to scale beyond one person's taste.",
  Strategy:
    "Strategists, founders and anyone who has to make a persuasive argument with limited time.",
};

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const index = resources.findIndex((item) => item.slug === resource.slug);
  const related = resources.filter((item) => item.slug !== resource.slug).slice(0, 2);
  const resourceJsonLd = {
    "@context": "https://schema.org",
    "@type": "DigitalDocument",
    name: resource.title,
    description: resource.description,
    url: `${siteUrl}${resource.file}`,
    mainEntityOfPage: `${siteUrl}/resources/${resource.slug}`,
    encodingFormat: "application/pdf",
    isAccessibleForFree: true,
    genre: resource.category,
    publisher: {
      "@type": "Organization",
      name: "Sable",
      url: siteUrl,
    },
  };

  return (
    <>
      <PageHero
        index="15"
        eyebrow={`Resource · ${resource.category}`}
        title={resource.title}
        description={resource.summary}
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: resource.title },
        ]}
        meta={[
          { label: "Format", value: resource.format },
          { label: "Length", value: `${resource.pages} pages` },
          { label: "Category", value: resource.category },
          { label: "Price", value: "Free" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <ResourceCover resource={resource} index={index} />
              <div className="mt-4 border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.58rem] font-semibold tracking-[0.1em] uppercase">
                      Ready when you are
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {resource.format} · {resource.pages} pages · Free
                    </p>
                  </div>
                  <a
                    href={assetPath(resource.file)}
                    download
                    className="grid size-11 shrink-0 place-items-center bg-ink text-paper transition-colors hover:bg-electric hover:text-white"
                    aria-label={`Download ${resource.title}`}
                  >
                    <Download size={17} />
                  </a>
                </div>
                <a
                  href={assetPath(resource.file)}
                  download
                  className="mt-4 flex items-center justify-center gap-2 border border-line px-4 py-3 text-[0.6rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-ink"
                >
                  <Download size={13} />
                  Download the PDF
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="eyebrow">About this resource</p>
                <p className="display mt-5 text-[clamp(1.8rem,3.5vw,3rem)]">
                  {resource.description}
                </p>
              </Reveal>

              <Reveal className="mt-10">
                <h2 className="border-b border-line pb-3 text-[0.62rem] font-semibold tracking-[0.13em] uppercase">
                  What is inside
                </h2>
                <ul className="mt-5 space-y-3">
                  {resource.inside.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Check size={14} className="mt-1 shrink-0 text-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    Who it is for
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {audiences[resource.category] ??
                      "Anyone who wants a more practical way into the topic."}
                  </p>
                </div>
                <div>
                  <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    How to use it
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Print it, annotate it, use it in a workshop. It is designed to be worked
                    through, not admired.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
                <ArrowLink href="/resources" variant="outline">
                  All resources
                </ArrowLink>
                <ArrowLink href="/contact" variant="text">
                  Ask us about it
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-16 sm:py-20">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Keep going</p>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.8rem)]">Related resources.</h2>
            </div>
            <Link
              href="/resources"
              className="hidden text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase hover:text-ink sm:inline-flex sm:items-center sm:gap-1"
            >
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((item, relatedIndex) => (
              <Link key={item.slug} href={`/resources/${item.slug}`} className="group block">
                <ResourceCover resource={item} index={relatedIndex + 2} />
                <div className="flex items-center justify-between gap-4 border-b border-line py-3">
                  <span className="font-display text-lg tracking-[-0.03em] group-hover:text-electric">
                    {item.title}
                  </span>
                  <ArrowUpRight size={14} className="text-muted" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-14 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-6">
            <p className="eyebrow">More useful things</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.6rem)]">
              Sent occasionally. Never wasted.
            </h2>
          </div>
          <div className="sm:col-span-5 sm:col-start-8 sm:justify-self-end">
            <NewsletterForm compact />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resourceJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
