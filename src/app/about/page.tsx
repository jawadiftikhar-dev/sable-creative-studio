import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { team } from "@/data/team";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the studio",
  description:
    "Sable is an independent creative studio in Islamabad, Pakistan. Read our story, mission, values and the culture behind the work.",
  path: "/about",
});

const values = [
  {
    title: "Clarity over cleverness",
    body: "The best idea is usually the one people understand immediately and feel for a long time. We work hard to make things simple, not simplistic.",
  },
  {
    title: "Craft is a form of respect",
    body: "For the audience, the client and the idea. Detail matters because people notice when something has been made with care.",
  },
  {
    title: "Say the true thing",
    body: "We are direct, kind and specific. A good no is more useful than a vague yes, and an honest question beats a confident assumption.",
  },
  {
    title: "Stay curious",
    body: "We read, ask, prototype and change our minds. Expertise is not knowing everything; it is knowing what deserves another look.",
  },
  {
    title: "Build for the long run",
    body: "We design identities and systems that can grow, not just launch. The work should still make sense when the trend has moved on.",
  },
  {
    title: "Make room for people",
    body: "Different perspectives make the work better. We build teams and processes where people can do their best thinking and still have a life.",
  },
];

const leadership = team.filter((member) => member.leadership);

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About Sable"
        title={
          <>
            Built for the
            <br />
            <span className="text-electric">curious.</span>
          </>
        }
        description="We are an independent studio of strategists, designers, writers and builders. Small on purpose, serious about the work, generous with ideas."
        breadcrumbs={[{ label: "About", href: "/about" }]}
        meta={[
          { label: "Founded", value: "2012, Islamabad" },
          { label: "Studio", value: "Islamabad, Pakistan" },
          { label: "Team", value: "Eight, and growing" },
          { label: "Ownership", value: "Independent" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">Our story</p>
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
                  A studio built on close attention, good arguments and the belief that a brand is
                  a behaviour, not a logo.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-9">
              <Reveal>
                <p className="display max-w-5xl text-[clamp(2.3rem,5vw,5.2rem)]">
                  We started with a table, two laptops and a stubborn idea: that the best creative
                  work happens when strategy and making sit in the same conversation.
                </p>
              </Reveal>
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:max-w-4xl">
                <Reveal delay={0.05}>
                  <p className="text-sm leading-relaxed text-muted">
                    Sable was founded in Islamabad in 2012 by Amara Okafor. The early work was
                    mostly cultural organisations and small companies with big ambitions. Word
                    travelled, and the studio grew carefully. In 2019 we expanded into a larger
                    studio in Islamabad and began working with remote collaborators across
                    Pakistan.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-sm leading-relaxed text-muted">
                    Fourteen years later, we are still independent and still deliberately small.
                    We take on fewer projects than we could, with more senior attention than is
                    usual. We like it that way. It keeps the work personal and the thinking honest.
                  </p>
                </Reveal>
              </div>
              <div className="mt-14 grid gap-5 sm:grid-cols-12">
                <Reveal className="sm:col-span-8">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image
                      src="/images/studio/workspace.jpg"
                      alt="The Sable studio workspace in Islamabad"
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    The Sable studio, Islamabad.
                  </p>
                </Reveal>
                <Reveal delay={0.1} className="sm:col-span-4 sm:pt-20">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                    <Image
                      src="/images/studio/collaboration.jpg"
                      alt="Sable team members working together"
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                    Working in the open.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid border-b border-line lg:grid-cols-2">
        <div className="relative overflow-hidden bg-electric p-8 text-white sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 size-72 rounded-full border border-white/20"
          />
          <Reveal>
            <p className="text-[0.62rem] font-semibold tracking-[0.15em] text-white/60 uppercase">
              Mission
            </p>
            <h2 className="display mt-6 max-w-xl text-[clamp(2.5rem,4.5vw,4.4rem)]">
              Give ambitious ideas a form people can feel.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">
              We make the complex clear, the generic specific and the good better. Our job is to
              turn what an organisation believes into something it can show.
            </p>
          </Reveal>
        </div>
        <div className="bg-surface p-8 sm:p-12 lg:p-16">
          <Reveal>
            <p className="text-[0.62rem] font-semibold tracking-[0.15em] text-muted uppercase">
              Vision
            </p>
            <h2 className="display mt-6 max-w-xl text-[clamp(2.5rem,4.5vw,4.4rem)]">
              A world where good ideas are not lost to bad expression.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              We imagine a creative industry that is more useful and less noisy: fewer things,
              made better; more listening, less showing off; brands that earn their place by being
              genuinely worth choosing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="02"
            eyebrow="What we value"
            title="A point of view, not a poster."
            description="These are the things we argue for in the studio. They shape who we hire and how we make decisions."
          />
          <div className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal
                key={value.title}
                delay={(index % 3) * 0.05}
                className="border-b border-line sm:odd:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r"
              >
                <article className="group flex h-full flex-col p-6 transition-colors hover:bg-surface sm:p-8 lg:min-h-[19rem]">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.62rem] tracking-[0.12em] text-muted">
                      0{index + 1}
                    </span>
                    <span className="size-1.5 rounded-full bg-electric opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-12 font-display text-2xl tracking-[-0.04em]">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="culture" className="scroll-mt-24 border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">Culture</p>
                <h2 className="display mt-5 text-[clamp(2.7rem,5vw,5rem)]">
                  Close together.
                  <br />
                  Wide open.
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                  We work in small teams with direct access to the people making decisions. Long
                  tables, honest critique, lunch together when we can. Deep work is protected;
                  theatre is not required.
                </p>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.6rem] font-medium tracking-[0.1em] text-muted uppercase">
                  <span>4-day summer weeks</span>
                  <span>Hybrid, with intent</span>
                  <span>Learning budget</span>
                </div>
                <ArrowLink href="/careers" className="mt-8">
                  Join the studio
                </ArrowLink>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              <Reveal className="sm:col-span-2">
                <div className="relative aspect-[16/8] overflow-hidden bg-surface">
                  <Image
                    src="/images/studio/workshop.jpg"
                    alt="A workshop session around a table at Sable"
                    fill
                    sizes="(min-width: 1024px) 65vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src="/images/studio/desk.jpg"
                    alt="Materials on a desk in the Sable studio"
                    fill
                    sizes="(min-width: 1024px) 32vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src="/images/studio/team.jpg"
                    alt="The Sable team gathered together"
                    fill
                    sizes="(min-width: 1024px) 32vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="03"
            eyebrow="Leading the work"
            title="Senior people. Actual involvement."
            action={<ArrowLink href="/team">Meet the whole team</ArrowLink>}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((member, index) => (
              <Reveal key={member.slug} delay={index * 0.05}>
                <Link href={`/team#${member.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2 border-b border-line py-3">
                    <div>
                      <h3 className="font-display text-lg tracking-[-0.03em]">{member.name}</h3>
                      <p className="mt-0.5 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                        {member.role}
                      </p>
                    </div>
                    <ArrowUpRight size={14} className="mt-1 text-muted" aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Work with us"
        title={
          <>
            Bring us
            <br />
            the real question.
          </>
        }
        description="We are at our best when the brief is honest and the ambition is clear. Start a conversation."
      />
    </>
  );
}
