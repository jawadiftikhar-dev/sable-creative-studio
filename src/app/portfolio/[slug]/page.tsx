import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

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
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    image: project.cover,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative min-h-[72svh] overflow-hidden bg-obsidian text-warm sm:min-h-[78svh]">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />
        <div className="shell relative z-10 flex min-h-[72svh] flex-col justify-between pt-8 pb-8 sm:min-h-[78svh] sm:pt-10 sm:pb-12">
          <Breadcrumbs
            inverted
            items={[
              { label: "Portfolio", href: "/portfolio" },
              { label: project.title },
            ]}
          />
          <div>
            <div className="flex flex-wrap items-center gap-3 text-[0.62rem] font-medium tracking-[0.12em] text-white/60 uppercase">
              <span>{project.sector}</span>
              <span className="size-1 rounded-full bg-white/40" />
              <span>{project.year}</span>
              <span className="size-1 rounded-full bg-white/40" />
              <span>{project.duration}</span>
            </div>
            <h1 className="display mt-5 text-[clamp(3.6rem,11vw,10.5rem)]">{project.title}</h1>
            <div className="mt-7 flex flex-col gap-5 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-white/65">{project.summary}</p>
              <Link
                href={`/case-studies/${project.slug}`}
                className="group inline-flex shrink-0 items-center gap-3 text-[0.64rem] font-semibold tracking-[0.12em] uppercase"
              >
                Read the case study
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">Project overview</p>
                <dl className="mt-6 space-y-4 text-xs">
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Client</dt>
                    <dd className="text-right font-medium">{project.client}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Sector</dt>
                    <dd className="text-right font-medium">{project.sector}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Year</dt>
                    <dd className="text-right font-medium">{project.year}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Duration</dt>
                    <dd className="text-right font-medium">{project.duration}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:col-start-5">
              <Reveal>
                <p className="display text-[clamp(2rem,4vw,3.7rem)]">{project.intro}</p>
              </Reveal>
              <Reveal delay={0.07}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="border border-line px-3 py-2 text-[0.58rem] tracking-[0.08em] text-muted uppercase"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="grid gap-6 sm:grid-cols-12 sm:gap-8">
            {project.gallery.map((image, imageIndex) => (
              <Reveal
                key={`${image.src}-${imageIndex}`}
                delay={imageIndex * 0.05}
                className={
                  imageIndex === 0
                    ? "sm:col-span-12"
                    : imageIndex === 1
                      ? "sm:col-span-7"
                      : "sm:col-span-5 sm:pt-20"
                }
              >
                <figure>
                  <div
                    className={`relative overflow-hidden bg-surface ${
                      imageIndex === 0
                        ? "aspect-[16/9]"
                        : imageIndex === 1
                          ? "aspect-[4/3]"
                          : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={imageIndex === 0 ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between gap-4 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    <span>{image.caption}</span>
                    <span>{String(imageIndex + 1).padStart(2, "0")}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-8 sm:grid-cols-3">
            {project.results.map((result, index) => (
              <Reveal key={result.label} delay={index * 0.05}>
                <p className="display text-[clamp(3rem,7vw,6rem)] text-electric">{result.value}</p>
                <p className="mt-3 max-w-[12rem] text-[0.65rem] font-medium tracking-[0.1em] text-muted uppercase">
                  {result.label}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Want the thinking behind the outcome? The case study goes deeper into the challenge,
              process and decisions.
            </p>
            <ArrowLink href={`/case-studies/${project.slug}`} variant="outline">
              Read the full story
            </ArrowLink>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <Link href={`/portfolio/${nextProject.slug}`} className="group block">
          <div className="shell grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Next project</p>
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
    </>
  );
}
