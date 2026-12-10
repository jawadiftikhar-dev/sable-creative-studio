import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CtaSection } from "@/components/ui/cta-section";
import { Reveal } from "@/components/ui/reveal";
import { getProject, projects } from "@/data/projects";
import { pageMetadata, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };
  return pageMetadata({
    title: `${project.title} case study`,
    description: project.summary,
    path: `/case-studies/${project.slug}`,
    image: project.cover,
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.title} case study`,
    description: project.summary,
    image: `${siteUrl}${project.cover}`,
    author: { "@type": "Organization", name: "Sable" },
    publisher: { "@type": "Organization", name: "Sable" },
    mainEntityOfPage: `${siteUrl}/case-studies/${project.slug}`,
  };

  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="shell pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
            <Breadcrumbs
              items={[
                { label: "Case studies", href: "/case-studies" },
                { label: project.title },
              ]}
            />
            <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-[0.62rem] font-medium tracking-[0.12em] text-muted uppercase">
                  <span>Case study {project.number}</span>
                  <span className="size-1 rounded-full bg-electric" />
                  <span>{project.year}</span>
                </div>
                <h1 className="display mt-5 text-[clamp(3.5rem,10vw,9rem)]">{project.title}</h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {project.intro}
                </p>
              </div>
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={project.gallery[0].src}
                    alt={project.gallery[0].alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                  {project.gallery[0].caption}
                </p>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-4">
              {[
                { label: "Client", value: project.client },
                { label: "Sector", value: project.sector },
                { label: "Services", value: project.services.slice(0, 2).join(", ") },
                { label: "Duration", value: project.duration },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-[0.6rem] tracking-[0.12em] text-muted uppercase">{item.label}</dt>
                  <dd className="mt-1 text-xs font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  On this page
                </p>
                <nav aria-label="Case study contents" className="mt-4">
                  <ol className="space-y-2 text-sm">
                    {[
                      { label: "The challenge", href: "#challenge" },
                      { label: "The approach", href: "#approach" },
                      { label: "The solution", href: "#solution" },
                      { label: "The outcome", href: "#outcome" },
                      { label: "Client perspective", href: "#perspective" },
                    ].map((item, itemIndex) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="group flex items-center gap-3 text-muted transition-colors hover:text-ink"
                        >
                          <span className="text-[0.58rem]">0{itemIndex + 1}</span>
                          <span className="border-b border-transparent pb-0.5 group-hover:border-line">
                            {item.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-8 border-t border-line pt-5">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.1em] uppercase hover:text-electric"
                  >
                    View visual archive
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="max-w-3xl lg:col-span-7 lg:col-start-5">
              <section id="challenge" className="scroll-mt-28">
                <Reveal>
                  <p className="eyebrow">01 · The challenge</p>
                  <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.8rem)]">
                    What needed to change.
                  </h2>
                  <p className="mt-7 text-base leading-relaxed text-muted">{project.challenge}</p>
                </Reveal>
              </section>

              <Reveal className="my-12 sm:my-16">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={project.gallery[1].src}
                      alt={project.gallery[1].alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 flex justify-between gap-4 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                    <span>{project.gallery[1].caption}</span>
                    <span>02</span>
                  </figcaption>
                </figure>
              </Reveal>

              <section id="approach" className="scroll-mt-28">
                <Reveal>
                  <p className="eyebrow">02 · The approach</p>
                  <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.8rem)]">
                    How we found the centre.
                  </h2>
                  <p className="mt-7 text-base leading-relaxed text-muted">{project.approach}</p>
                </Reveal>
              </section>

              <Reveal className="my-12 border-y border-line py-10 sm:my-16">
                <Quote size={24} aria-hidden="true" className="text-electric" />
                <p className="display mt-5 text-[clamp(1.7rem,3.4vw,2.8rem)]">
                  “{project.quote.text}”
                </p>
                <p className="mt-5 text-[0.62rem] tracking-[0.1em] text-muted uppercase">
                  {project.quote.author} · {project.quote.role}
                </p>
              </Reveal>

              <section id="solution" className="scroll-mt-28">
                <Reveal>
                  <p className="eyebrow">03 · The solution</p>
                  <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.8rem)]">
                    What we made.
                  </h2>
                  <p className="mt-7 text-base leading-relaxed text-muted">{project.solution}</p>
                </Reveal>
              </section>

              <Reveal className="mt-12 sm:mt-16">
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface sm:aspect-[4/3]">
                    <Image
                      src={project.gallery[2].src}
                      alt={project.gallery[2].alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 flex justify-between gap-4 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                    <span>{project.gallery[2].caption}</span>
                    <span>03</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        <section id="outcome" className="scroll-mt-24 border-y border-white/15 bg-obsidian text-warm">
          <div className="shell py-16 sm:py-20 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <p className="eyebrow text-white/60">04 · The outcome</p>
                <h2 className="display mt-5 text-[clamp(2.5rem,4.8vw,4.8rem)]">
                  What changed.
                </h2>
              </Reveal>
              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
                {project.results.map((result, resultIndex) => (
                  <Reveal key={result.label} delay={resultIndex * 0.05}>
                    <p className="display text-[clamp(3rem,6vw,5.5rem)] text-electric">
                      {result.value}
                    </p>
                    <p className="mt-2 text-[0.62rem] tracking-[0.1em] text-white/45 uppercase">
                      {result.label}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="perspective" className="scroll-mt-24 border-b border-line">
          <div className="shell py-16 sm:py-20 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="eyebrow">05 · Client perspective</p>
                  <p className="mt-4 text-[0.62rem] tracking-[0.1em] text-muted uppercase">
                    {project.client} · {project.sector}
                  </p>
                </Reveal>
              </div>
              <Reveal delay={0.05} className="lg:col-span-8">
                <blockquote className="display max-w-4xl text-[clamp(2rem,4.5vw,4.2rem)]">
                  “{project.quote.text}”
                </blockquote>
                <footer className="mt-7 flex items-center gap-3 text-[0.65rem] tracking-[0.08em] uppercase">
                  <span className="font-semibold">{project.quote.author}</span>
                  <span className="size-1 rounded-full bg-electric" />
                  <span className="text-muted">{project.quote.role}</span>
                </footer>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-b border-line">
          <Link href={`/case-studies/${nextProject.slug}`} className="group block">
            <div className="shell grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow">Next case study</p>
                <h2 className="display mt-5 text-[clamp(3rem,8vw,8rem)] transition-colors group-hover:text-electric">
                  {nextProject.title}
                </h2>
                <p className="mt-3 text-[0.65rem] tracking-[0.1em] text-muted uppercase">
                  {nextProject.sector} · {nextProject.year}
                </p>
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">
                <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden bg-surface">
                  <Image
                    src={nextProject.cover}
                    alt={nextProject.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-warm text-obsidian">
                    <ArrowRight size={17} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      </article>

      <div className="border-b border-line">
        <div className="shell py-10">
          <ArrowLink href="/case-studies" variant="text">
            All case studies
          </ArrowLink>
        </div>
      </div>

      <CtaSection
        eyebrow="Your turn"
        title={
          <>
            What are
            <br />
            you making?
          </>
        }
        description="If this story feels close to your problem, we should talk."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
