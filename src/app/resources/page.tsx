import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { ResourceCover } from "@/components/resources/resource-cover";
import { resourceCategories, resources } from "@/data/resources";
import { assetPath } from "@/lib/asset-path";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Resources",
  description:
    "Free practical guides, checklists and toolkits from Sable on brand, design systems, accessibility, naming, pitching and launching websites.",
  path: "/resources",
});

export default function ResourcesPage() {
  const featured = resources.find((resource) => resource.featured) ?? resources[0];

  return (
    <>
      <PageHero
        index="15"
        eyebrow="Resources"
        title={
          <>
            Useful things,
            <br />
            freely <span className="text-electric">shared.</span>
          </>
        }
        description="The frameworks, checklists and templates we actually use in the studio. No email gate, no drip campaign. Take what helps and make it yours."
        breadcrumbs={[{ label: "Resources", href: "/resources" }]}
        meta={[
          { label: "Downloads", value: `${resources.length} free resources` },
          { label: "Formats", value: "PDF guides & toolkits" },
          { label: "Topics", value: resourceCategories.slice(1).join(" · ") },
          { label: "Licence", value: "Use, adapt, credit" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <ResourceCover resource={featured} index={0} />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
              <p className="eyebrow">Featured resource</p>
              <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.8rem)]">
                {featured.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted">{featured.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ArrowLink href={`/resources/${featured.slug}`} variant="solid">
                  View the resource
                </ArrowLink>
                <a
                  href={assetPath(featured.file)}
                  download
                  className="inline-flex items-center gap-2 border border-line px-5 py-4 text-[0.64rem] font-semibold tracking-[0.11em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <Download size={14} />
                  Download PDF
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="The library"
            title="Take what is useful."
            description="Each resource is a real studio artefact: written to be used, not just downloaded."
            action={<ArrowLink href="/contact">Suggest a resource</ArrowLink>}
          />
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource, index) => (
              <Reveal key={resource.slug} delay={(index % 3) * 0.04}>
                <Link href={`/resources/${resource.slug}`} className="group block">
                  <ResourceCover resource={resource} index={index} />
                  <div className="flex items-start justify-between gap-4 border-b border-line py-4">
                    <div>
                      <h3 className="font-display text-xl tracking-[-0.035em] transition-colors group-hover:text-electric">
                        {resource.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                        {resource.summary}
                      </p>
                    </div>
                    <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell grid gap-8 py-16 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-6">
            <p className="eyebrow">A note on use</p>
            <p className="mt-4 max-w-lg font-display text-xl tracking-[-0.035em] sm:text-2xl">
              Use them with clients, in workshops, inside your team. A credit is welcome, not
              required. Do not resell them as your own.
            </p>
          </div>
          <div className="sm:col-span-5 sm:col-start-8 sm:justify-self-end">
            <NewsletterForm compact />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-6 py-14 sm:grid-cols-12 sm:items-center">
          <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase sm:col-span-3">
            Want it made for you?
          </p>
          <p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] tracking-[-0.04em] sm:col-span-6">
            We put these ideas to work on real projects every day.
          </p>
          <div className="sm:col-span-3 sm:justify-self-end">
            <ArrowLink href="/contact" variant="outline">
              Start a project
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
