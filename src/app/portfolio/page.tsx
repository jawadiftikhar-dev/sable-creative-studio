import type { Metadata } from "next";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { PortfolioFilter } from "@/components/work/portfolio-filter";
import { projectCategories, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Selected brand, product and digital work by Sable for clients across finance, hospitality, technology, culture, health and more.",
  path: "/portfolio",
  image: "/images/work/northwind.jpg",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Selected work"
        title={
          <>
            Made to be
            <br />
            <span className="text-electric">lived with.</span>
          </>
        }
        description="A living archive of identities, products and digital experiences. Different problems, different shapes, the same attention to what matters."
        breadcrumbs={[{ label: "Portfolio", href: "/portfolio" }]}
        meta={[
          { label: "Projects", value: `${projects.length} in this edit` },
          { label: "Sectors", value: "8 represented" },
          { label: "Years", value: "2012 – 2026" },
          { label: "View", value: "Filter the index below" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="flex items-end justify-between gap-5 pb-6">
            <h2 className="font-display text-2xl tracking-[-0.04em] sm:text-3xl">The index</h2>
            <p className="text-[0.58rem] tracking-[0.1em] text-muted uppercase">
              Filter · Search · Sort
            </p>
          </div>
          <PortfolioFilter projects={projects} categories={projectCategories} />
        </div>
      </section>

      <section className="bg-obsidian text-warm">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-white/60">A note on style</p>
              <h2 className="display mt-5 max-w-3xl text-[clamp(2.7rem,5.4vw,5.6rem)]">
                No house style. A house habit.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
              <p className="text-sm leading-relaxed text-white/55">
                We do not arrive with a signature look to apply. We look closely, argue honestly and
                build the visual language the idea actually needs. The consistency is in the
                thinking, not the surface.
              </p>
              <div className="mt-6 flex gap-6 border-t border-white/15 pt-5 text-[0.6rem] tracking-[0.1em] text-white/40 uppercase">
                <span>Brand</span>
                <span>Product</span>
                <span>Digital</span>
                <span>Motion</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Your project next?"
        title={
          <>
            Bring us
            <br />
            something real.
          </>
        }
        description="A new brand, a difficult product, a site that has lost its way. We like a problem with texture."
      />
    </>
  );
}
