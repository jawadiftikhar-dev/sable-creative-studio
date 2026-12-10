import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Sector experience across financial services, hospitality, architecture, technology, energy, fashion, health and culture.",
  path: "/industries",
  image: "/images/work/solis.jpg",
});

const principles = [
  {
    title: "We learn your language",
    body: "Sector fluency is not jargon. It is understanding what your customers worry about, what regulators expect and where the real risk sits.",
  },
  {
    title: "Then we question it",
    body: "Experience gives us patterns. Curiosity stops us from applying them lazily. Every industry has its own version of the obvious answer.",
  },
  {
    title: "We bring the outside in",
    body: "The best ideas often come from a neighbouring category. We connect what we have seen elsewhere with what is genuinely true here.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Sector experience"
        title={
          <>
            Context is
            <br />
            a competitive <span className="text-electric">advantage.</span>
          </>
        }
        description="We work across eight sectors, not to be everywhere, but because good ideas travel. Each industry brings its own constraints, language and definition of trust."
        breadcrumbs={[{ label: "Industries", href: "/industries" }]}
        meta={[
          { label: "Sectors", value: "8 active practices" },
          { label: "Projects", value: "Across 11 countries" },
          { label: "Ways in", value: "Brand · Product · Digital" },
          { label: "Team", value: "Amsterdam · New York" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell flex flex-wrap gap-2 py-5">
          {industries.map((industry) => (
            <a
              key={industry.slug}
              href={`#${industry.slug}`}
              className="border border-line px-3 py-2 text-[0.58rem] font-medium tracking-[0.08em] text-muted uppercase transition-colors hover:border-ink/40 hover:text-ink"
            >
              {industry.title}
            </a>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
            {industries.map((industry, index) => (
              <Reveal
                key={industry.slug}
                delay={(index % 2) * 0.06}
                className={index % 2 === 1 ? "sm:pt-24" : undefined}
              >
                <article id={industry.slug} className="group scroll-mt-28">
                  <div
                    className={`relative overflow-hidden bg-surface ${
                      index % 3 === 0 ? "aspect-[4/3]" : index % 3 === 1 ? "aspect-[4/5]" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={industry.image}
                      alt={`${industry.title} project by Sable`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.035]"
                    />
                    <span className="absolute top-4 left-4 border border-white/25 bg-black/20 px-2 py-1 text-[0.55rem] tracking-[0.1em] text-white uppercase backdrop-blur-sm">
                      {industry.number}
                    </span>
                  </div>
                  <div className="border-b border-line py-5">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-none tracking-[-0.05em]">
                        {industry.title}
                      </h2>
                      <Link
                        href={`/case-studies/${industry.projectSlug}`}
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white"
                        aria-label={`See ${industry.title} case study`}
                      >
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                      {industry.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {industry.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.07em] text-muted uppercase"
                        >
                          {capability}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-baseline gap-3 border-t border-line pt-4">
                      <span className="font-display text-2xl tracking-[-0.04em] text-electric">
                        {industry.stat.value}
                      </span>
                      <span className="text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                        {industry.stat.label}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="How it helps"
            title="Fluent, not formulaic."
            description="Sector knowledge should shorten the distance to the real question, not shorten the curiosity."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.05}>
                <div className="border-t border-line pt-5">
                  <span className="text-[0.62rem] text-muted">0{index + 1}</span>
                  <h3 className="mt-8 font-display text-2xl tracking-[-0.04em]">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Your sector, your problem"
        title={
          <>
            Different rules.
            <br />
            Same rigour.
          </>
        }
        description="Tell us what context we need to understand. We will bring the questions."
      />
    </>
  );
}
