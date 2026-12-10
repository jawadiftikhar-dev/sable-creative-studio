import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Case studies",
  description:
    "Go behind the work: the challenge, the thinking and the outcomes of Sable projects across brand, product and digital.",
  path: "/case-studies",
  image: "/images/work/fieldnote.jpg",
});

export default function CaseStudiesPage() {
  const [featured, ...rest] = projects;

  return (
    <>
      <PageHero
        index="05"
        eyebrow="Behind the work"
        title={
          <>
            The story
            <br />
            behind the <span className="text-electric">surface.</span>
          </>
        }
        description="Every project looks inevitable at the end. These are the questions, arguments, wrong turns and decisions that got there."
        breadcrumbs={[{ label: "Case studies", href: "/case-studies" }]}
        meta={[
          { label: "Case studies", value: `${projects.length} published` },
          { label: "Across", value: "Brand · Product · Digital" },
          { label: "Written by", value: "The people who did the work" },
          { label: "Updated", value: "Continuously" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <Reveal>
            <Link href={`/case-studies/${featured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image
                    src={featured.cover}
                    alt={featured.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="lg:col-span-4 lg:pb-2">
                <p className="eyebrow">Featured case study</p>
                <h2 className="display mt-5 text-[clamp(2.8rem,5vw,4.8rem)] transition-colors group-hover:text-electric">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">{featured.summary}</p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                  <span>{featured.sector}</span>
                  <span>{featured.year}</span>
                  <span>{featured.duration}</span>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.12em] uppercase">
                  Read the story
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell">
          {rest.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 0.03, 0.12)}>
              <Link
                href={`/case-studies/${project.slug}`}
                className="group grid gap-6 border-b border-line py-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="flex items-center gap-4 lg:col-span-1">
                  <span className="text-[0.62rem] text-muted">{project.number}</span>
                </div>
                <div className="lg:col-span-5">
                  <h2 className="font-display text-[clamp(2rem,4vw,3.7rem)] leading-none tracking-[-0.05em] transition-colors group-hover:text-electric">
                    {project.title}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.categories.map((category) => (
                      <span
                        key={category}
                        className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.08em] text-muted uppercase"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:col-span-4">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 lg:col-span-2 lg:h-full lg:flex-col lg:items-end lg:justify-between lg:py-1">
                  <div className="text-right text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    <p>{project.year}</p>
                    <p className="mt-1">{project.sector}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Prefer the short version?</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4.8rem)]">
              The work, without the commentary.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-muted">
              Browse the visual archive with filters for discipline, sector and project type.
            </p>
            <ArrowLink href="/portfolio" variant="outline" className="mt-5">
              Open portfolio
            </ArrowLink>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Have a similar problem?"
        title={
          <>
            Every case
            <br />
            starts somewhere.
          </>
        }
        description="Tell us where you are. We will bring a clear head and a few good questions."
      />
    </>
  );
}
