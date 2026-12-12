import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Brand strategy, visual identity, digital products, web experiences, motion and launch. One senior team across the whole creative process.",
  path: "/services",
});

const phases = [
  { title: "Understand", body: "Research, interviews, a clear read of the context and the real question." },
  { title: "Define", body: "A strategy and creative platform specific enough to make decisions with." },
  { title: "Make", body: "Design, writing, prototyping and development in one connected loop." },
  { title: "Land", body: "Launch, training and a system your team can carry forward." },
];

const disciplines = [
  { label: "Strategy", detail: "The argument" },
  { label: "Identity", detail: "The signal" },
  { label: "Product", detail: "The utility" },
  { label: "Digital", detail: "The experience" },
  { label: "Motion", detail: "The behaviour" },
  { label: "Growth", detail: "The momentum" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="What we do"
        title={
          <>
            One team.
            <br />
            Whole <span className="text-electric">story.</span>
          </>
        }
        description="We work across strategy, identity, product and digital. Not because we like doing everything, but because the best answers usually cross a boundary."
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        meta={[
          { label: "Disciplines", value: "Six, connected" },
          { label: "Ways to engage", value: "Sprint · Project · Partner" },
          { label: "Starting from", value: "Rs 3,900,000" },
          { label: "Where", value: "Islamabad, Pakistan · Remote" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="How we work"
            title="A process with room for surprise."
            description="Clear phases, honest checkpoints and enough flexibility to follow the evidence. No black box, no theatre."
          />
          <div className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {phases.map((phase, index) => (
              <Reveal
                key={phase.title}
                delay={index * 0.04}
                className="border-b border-line sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:not-last:border-r"
              >
                <div className="flex h-full min-h-[14rem] flex-col p-6 sm:p-8">
                  <span className="text-[0.62rem] tracking-[0.12em] text-muted">0{index + 1}</span>
                  <h3 className="mt-auto font-display text-2xl tracking-[-0.04em]">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{phase.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="Pick a door. We will find the room."
            description="Most projects combine two or three services. Browse each one, or tell us the problem and we will suggest the shape."
          />
          <div className="mt-12 border-t border-line lg:mt-16">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.03, 0.15)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid gap-5 border-b border-line py-7 transition-colors hover:bg-surface sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-4"
                >
                  <span className="text-[0.62rem] tracking-[0.12em] text-muted lg:col-span-1">
                    {service.number}
                  </span>
                  <div className="lg:col-span-5">
                    <h2 className="font-display text-[clamp(2rem,4vw,3.8rem)] leading-none tracking-[-0.055em] transition-colors group-hover:text-electric">
                      {service.title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 lg:col-span-4">
                    {service.capabilities.slice(0, 4).map((capability) => (
                      <span
                        key={capability}
                        className="border border-line px-2 py-1 text-[0.56rem] tracking-[0.07em] text-muted uppercase"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between lg:col-span-2 lg:justify-end lg:gap-5">
                    <span className="text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                      Explore
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-obsidian py-20 text-warm sm:py-24 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-white/60">The joined-up bit</p>
              <h2 className="display mt-5 max-w-xl text-[clamp(2.7rem,5vw,5.3rem)]">
                Disciplines are useful. Silos are not.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/55">
                A strategy that cannot be designed is unfinished. A website that ignores the
                product is a costume. We keep the people who think and the people who make in the
                same room, from the first week.
              </p>
            </Reveal>
            <div className="lg:col-span-7 lg:pl-12">
              <div className="border-t border-white/15">
                {disciplines.map((discipline, index) => (
                  <Reveal key={discipline.label} delay={index * 0.03}>
                    <div className="group flex items-center justify-between border-b border-white/15 py-5">
                      <div className="flex items-baseline gap-5">
                        <span className="text-[0.6rem] text-white/35">0{index + 1}</span>
                        <span className="font-display text-2xl tracking-[-0.04em] sm:text-3xl">
                          {discipline.label}
                        </span>
                      </div>
                      <span className="text-[0.62rem] tracking-[0.1em] text-white/40 uppercase">
                        {discipline.detail}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end lg:py-28">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow">Engagement models</p>
            <h2 className="display mt-5 max-w-3xl text-[clamp(2.7rem,5.5vw,5.6rem)]">
              A sprint, a project, or a longer partnership.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:justify-self-end">
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Every engagement is scoped after a first conversation. Starting points are clear, and
              so is what changes them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ArrowLink href="/pricing" variant="outline">
                See pricing
              </ArrowLink>
              <ArrowLink href="/contact" variant="solid">
                Start a project
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        eyebrow="Not sure where to start?"
        title={
          <>
            Tell us the
            <br />
            messy version.
          </>
        }
        description="You do not need a perfect brief. A real problem and a willingness to look closely are enough to begin."
      />
    </>
  );
}
