import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Testimonials",
  description:
    "What clients say about working with Sable – honest words from founders, directors and product leaders across sectors.",
  path: "/testimonials",
  image: "/images/studio/collaboration.jpg",
});

const featured = testimonials[0];
const featuredProject = projects.find((project) => project.slug === featured.projectSlug);
const remaining = testimonials.slice(1);

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        index="09"
        eyebrow="Client voices"
        title={
          <>
            Trust is the
            <br />
            real <span className="text-electric">deliverable.</span>
          </>
        }
        description="We could tell you what it is like to work with us. They do it better. A collection of reflections from the people on the other side of the table."
        breadcrumbs={[{ label: "Testimonials", href: "/testimonials" }]}
        meta={[
          { label: "Feedback", value: "From real engagements" },
          { label: "Sectors", value: "8 represented" },
          { label: "Relationships", value: "Repeat work common" },
          { label: "Words", value: "Theirs, not ours" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <Reveal className="lg:col-span-5">
              <div className="relative min-h-[22rem] overflow-hidden bg-surface lg:h-full">
                <Image
                  src={featuredProject?.cover ?? "/images/studio/collaboration.jpg"}
                  alt={featuredProject?.coverAlt ?? "Sable collaborators"}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between bg-surface p-6 sm:p-10 lg:p-12">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">Featured</p>
                    <Quote size={26} aria-hidden="true" className="text-electric" />
                  </div>
                  <blockquote className="display mt-8 text-[clamp(1.8rem,4vw,3.7rem)]">
                    “{featured.quote}”
                  </blockquote>
                </div>
                <div className="mt-10 border-t border-line pt-5">
                  <p className="text-xs font-semibold">{featured.name}</p>
                  <p className="mt-1 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    {featured.role}, {featured.company}
                  </p>
                  {featuredProject ? (
                    <Link
                      href={`/case-studies/${featuredProject.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.1em] uppercase hover:text-electric"
                    >
                      Read the {featuredProject.title} story
                      <ArrowUpRight size={13} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((testimonial, index) => {
              const project = projects.find((item) => item.slug === testimonial.projectSlug);
              const isWide = index === 2 || index === 5;
              return (
                <Reveal
                  key={testimonial.name}
                  delay={(index % 3) * 0.04}
                  className={isWide ? "sm:col-span-2 lg:col-span-1" : undefined}
                >
                  <figure className="group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-colors hover:border-ink/30 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[0.55rem] tracking-[0.1em] text-muted uppercase">
                          {testimonial.industry}
                        </span>
                        <Quote size={18} aria-hidden="true" className="text-electric/70" />
                      </div>
                      <blockquote className="mt-7 font-display text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.15] tracking-[-0.03em]">
                        “{testimonial.quote}”
                      </blockquote>
                    </div>
                    <figcaption className="mt-8 border-t border-line pt-4">
                      <p className="text-xs font-semibold">{testimonial.name}</p>
                      <p className="mt-1 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                        {testimonial.role}, {testimonial.company}
                      </p>
                      {project ? (
                        <Link
                          href={`/case-studies/${project.slug}`}
                          className="mt-3 inline-flex items-center gap-1.5 text-[0.58rem] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-electric"
                        >
                          View project
                          <ArrowUpRight size={11} />
                        </Link>
                      ) : null}
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-obsidian text-warm">
        <div className="shell flex flex-col gap-8 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.6rem] tracking-[0.14em] text-white/40 uppercase">
              A few outcomes
            </p>
            <p className="mt-2 font-display text-xl tracking-[-0.03em]">
              Words are good. Numbers help too.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {["+46% direct bookings", "61% better retention", "2.1× project enquiries", "100 accessibility"].map(
              (stat) => (
                <span key={stat} className="text-[0.65rem] tracking-[0.08em] text-white/55 uppercase">
                  {stat}
                </span>
              ),
            )}
          </div>
          <ArrowLink href="/case-studies" variant="inverted">
            All case studies
          </ArrowLink>
        </div>
      </section>

      <CtaSection
        eyebrow="Write the next one"
        title={
          <>
            Let&apos;s give them
            <br />
            something to say.
          </>
        }
        description="The best testimonial is a project that made a real difference. Start there."
      />
    </>
  );
}
