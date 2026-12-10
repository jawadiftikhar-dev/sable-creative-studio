import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/work/project-card";
import { getService, services } from "@/data/services";
import { projects } from "@/data/projects";
import { pageMetadata, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((project) => service.relatedProjects.includes(project.slug));
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "ProfessionalService", name: "Sable", url: siteUrl },
    areaServed: "Worldwide",
    url: `${siteUrl}/services/${service.slug}`,
  };

  return (
    <>
      <PageHero
        index={service.number}
        eyebrow="Capability"
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        meta={service.outcomes.map((outcome) => ({ label: outcome.label, value: outcome.value }))}
      />

      <section className="border-b border-line">
        <div className="relative aspect-[16/9] max-h-[70svh] w-full overflow-hidden bg-surface sm:aspect-[16/7]">
          <Image
            src={service.image}
            alt={`${service.title} at Sable`}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-[clamp(1.25rem,4vw,4.5rem)] max-w-md text-[0.62rem] tracking-[0.08em] text-white/80 uppercase">
            {service.kicker}
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">The work</p>
                <p className="mt-4 text-[0.62rem] tracking-[0.12em] text-muted uppercase">
                  {service.number} / 06
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {service.outcomes.map((outcome) => (
                    <span key={outcome.label} className="border border-line px-3 py-2 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                      {outcome.value} · {outcome.label}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:col-start-5">
              <Reveal>
                <h2 className="display text-[clamp(2.2rem,4.6vw,4.6rem)]">
                  {service.kicker}
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-6 text-sm leading-relaxed text-muted sm:grid-cols-2">
                {service.description.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.05}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="What is included"
            title="Capable in the details."
            description="The exact mix is shaped around the project. These are the pieces we can bring."
            size="md"
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-7">
              <div className="grid border-t border-line sm:grid-cols-2">
                {service.capabilities.map((capability, index) => (
                  <div
                    key={capability}
                    className="flex items-center gap-4 border-b border-line py-4 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5"
                  >
                    <span className="text-[0.6rem] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm">{capability}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
              <div className="bg-surface p-6 sm:p-8">
                <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  Typical deliverables
                </p>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 border-t border-line pt-5">
                  <p className="text-xs leading-relaxed text-muted">
                    Every project ends with a handover session. You leave with files, documentation
                    and the ability to keep going.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-obsidian text-warm">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-white/60">The process</p>
              <h2 className="display mt-5 text-[clamp(2.5rem,4.8vw,4.9rem)]">
                Four moves.
                <br />
                No mystery.
              </h2>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-white/15">
                {service.process.map((step, index) => (
                  <Reveal key={step.title} delay={index * 0.04}>
                    <div className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-12 sm:gap-5">
                      <span className="text-[0.6rem] text-white/35 sm:col-span-2">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-xl tracking-[-0.03em] sm:col-span-4">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-white/55 sm:col-span-6">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="border-b border-line">
          <div className="shell py-20 sm:py-24 lg:py-28">
            <SectionHeading
              index="02"
              eyebrow="Related work"
              title="In practice."
              action={<ArrowLink href="/portfolio">All projects</ArrowLink>}
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.05}>
                  <ProjectCard
                    project={project}
                    aspect={index === 1 ? "portrait" : "landscape"}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection
        eyebrow={`${service.title} enquiry`}
        title={
          <>
            Need this?
            <br />
            Let&apos;s talk.
          </>
        }
        description="A short conversation is usually enough to know whether we are the right team for the problem."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
