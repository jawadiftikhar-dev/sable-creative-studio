import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { Marquee } from "@/components/ui/marquee";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { clientNames, partners } from "@/data/clients";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Clients & partners",
  description:
    "The organisations and specialist partners Sable collaborates with – long-term relationships built on good work and honest conversation.",
  path: "/clients",
  image: "/images/work/marea.jpg",
});

const spotlight = testimonials[1];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        index="08"
        eyebrow="Clients & partners"
        title={
          <>
            Good company.
            <br />
            Kept <span className="text-electric">long.</span>
          </>
        }
        description="We are only as good as the company we keep. These are the organisations and specialist partners we have built with, argued with and kept coming back to."
        breadcrumbs={[{ label: "Clients & partners", href: "/clients" }]}
        meta={[
          { label: "Client relationships", value: "Some since 2016" },
          { label: "Partner network", value: "Specialists, not resellers" },
          { label: "Sectors", value: "8 practices" },
          { label: "Geography", value: "Pakistan · South Asia · Worldwide" },
        ]}
      />

      <section className="border-b border-line py-12">
        <Marquee>
          {clientNames.map((client) => (
            <span
              key={client.name}
              className="mx-7 flex items-center gap-7 font-display text-2xl tracking-[-0.045em] text-ink/60 sm:mx-10 sm:text-4xl"
            >
              {client.name}
              <span className="size-1.5 rounded-full bg-electric/60" />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">Clients</p>
                <h2 className="display mt-5 text-[clamp(2.5rem,4.8vw,4.8rem)]">
                  The ones who trusted us with something real.
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                  Some relationships begin with a single sprint. Many become years of work. We are
                  grateful for both.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-line">
                {clientNames.map((client, index) => {
                  const project = projects.find((item) => item.client === client.name);
                  const content = (
                    <>
                      <span className="w-7 shrink-0 text-[0.58rem] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 font-display text-[clamp(1.3rem,2.5vw,2.1rem)] tracking-[-0.04em] transition-colors group-hover:text-electric">
                        {client.name}
                      </span>
                      <span className="hidden text-[0.58rem] tracking-[0.08em] text-muted uppercase sm:block">
                        {client.sector}
                      </span>
                      <span className="w-10 text-right text-[0.58rem] text-muted">
                        {client.since}
                      </span>
                      {project ? (
                        <ArrowUpRight size={14} className="shrink-0 text-muted" aria-hidden="true" />
                      ) : (
                        <span className="size-3.5 shrink-0" />
                      )}
                    </>
                  );
                  return (
                    <Reveal key={client.name} delay={Math.min(index * 0.015, 0.12)}>
                      {project ? (
                        <Link
                          href={`/case-studies/${project.slug}`}
                          className="group flex items-center gap-4 border-b border-line py-4"
                        >
                          {content}
                        </Link>
                      ) : (
                        <div className="group flex items-center gap-4 border-b border-line py-4">
                          {content}
                        </div>
                      )}
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="Partners"
            title="Better together, on purpose."
            description="We keep a small network of independent specialists we trust. They join when the work needs them, not because a pitch requires a logo slide."
          />
          <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {partners.map((partner, index) => (
              <Reveal key={partner.name} delay={(index % 4) * 0.04}>
                <div className="border-t border-line pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl tracking-[-0.035em]">{partner.name}</h3>
                    <span className="text-[0.56rem] text-muted">{partner.since}</span>
                  </div>
                  <p className="mt-1 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    {partner.sector}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {[
              ["One team, named people", "The core team stays close. Partners extend capability, they do not replace attention."],
              ["Clear roles, no fog", "Everyone knows who decides, who makes and who is responsible for what."],
              ["Shared standards", "We choose collaborators who care about the details as much as we do."],
            ].map(([title, body]) => (
              <div key={title}>
                <p className="text-xs font-semibold">{title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src="/images/work/marea.jpg"
                  alt="Marea hotel interior"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="eyebrow">Client perspective</p>
                <blockquote className="display mt-5 text-[clamp(1.9rem,4vw,3.7rem)]">
                  “{spotlight.quote}”
                </blockquote>
                <p className="mt-6 text-[0.62rem] tracking-[0.09em] text-muted uppercase">
                  {spotlight.name} · {spotlight.role}, {spotlight.company}
                </p>
                <ArrowLink href="/testimonials" className="mt-7">
                  More testimonials
                </ArrowLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Become the next good relationship"
        title={
          <>
            Let&apos;s see if
            <br />
            we fit.
          </>
        }
        description="A first conversation is free of theatre. Bring the problem, the context and the thing you are unsure about."
      />
    </>
  );
}
