import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { jobs } from "@/data/jobs";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Join Sable. Open roles in design, strategy and digital, plus what it is really like to work in our independent studio.",
  path: "/careers",
  image: "/images/studio/workshop.jpg",
});

const benefits = [
  { title: "Time to think", body: "Protected focus, sensible deadlines and a studio that would rather do less, better." },
  { title: "Senior exposure", body: "Direct contact with clients and decisions, whatever your title." },
  { title: "A learning budget", body: "Courses, conferences, books and the occasional strange side project." },
  { title: "Real flexibility", body: "Hybrid by default, with the understanding that life happens outside work." },
  { title: "Shared upside", body: "Competitive pay, pension contributions and a profit-sharing model for the team." },
  { title: "Four-day summer weeks", body: "July and August, without a cut in pay or ambition." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        index="11"
        eyebrow="Careers"
        title={
          <>
            Do work you
            <br />
            can stand <span className="text-electric">behind.</span>
          </>
        }
        description="We are a small studio with high standards and a human pace. If you want to make fewer things with more care, among people who will tell you the truth, keep reading."
        breadcrumbs={[{ label: "Careers", href: "/careers" }]}
        meta={[
          { label: "Open roles", value: `${jobs.length} positions` },
          { label: "Team", value: "8 people" },
          { label: "Studios", value: "Amsterdam · New York" },
          { label: "Working", value: "Hybrid · Remote · Contract" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">Why here</p>
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
                  The work is good. The people are kind. The expectations are clear. That is most
                  of it.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-9">
              <Reveal>
                <p className="display max-w-5xl text-[clamp(2.3rem,5vw,5.2rem)]">
                  You will be trusted with the real thing, supported when it is hard, and asked to
                  care about the difference.
                </p>
              </Reveal>
              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                <Reveal>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src="/images/studio/workshop.jpg"
                      alt="Sable team in a workshop"
                      fill
                      sizes="(min-width: 1024px) 35vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={0.06}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface sm:mt-12">
                    <Image
                      src="/images/studio/collaboration.jpg"
                      alt="Studio collaboration at Sable"
                      fill
                      sizes="(min-width: 1024px) 35vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="What we offer"
            title="Conditions for good work."
            description="Not a ping-pong table. The things that actually make a difference."
          />
          <div className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal
                key={benefit.title}
                delay={(index % 3) * 0.04}
                className="border-b border-line sm:odd:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r"
              >
                <div className="p-6 sm:p-8">
                  <span className="text-[0.6rem] tracking-[0.1em] text-muted">0{index + 1}</span>
                  <h3 className="mt-8 font-display text-2xl tracking-[-0.04em]">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.body}</p>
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
            eyebrow="Open roles"
            title="Come make something."
            description="We hire when we meet someone exceptional. These are the conversations open right now."
          />
          <div className="mt-12 border-t border-line">
            {jobs.map((job, index) => (
              <Reveal key={job.slug} delay={Math.min(index * 0.03, 0.12)}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group grid gap-4 border-b border-line py-6 sm:py-7 lg:grid-cols-12 lg:items-center lg:gap-6"
                >
                  <span className="text-[0.6rem] text-muted lg:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-[clamp(1.6rem,3vw,2.7rem)] leading-none tracking-[-0.04em] transition-colors group-hover:text-electric">
                      {job.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-muted">{job.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 lg:col-span-3">
                    <span className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.07em] text-muted uppercase">
                      {job.team}
                    </span>
                    <span className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.07em] text-muted uppercase">
                      {job.location}
                    </span>
                    <span className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.07em] text-muted uppercase">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-[0.6rem] tracking-[0.08em] text-muted uppercase lg:col-span-2">
                    Posted {formatDate(job.posted)}
                  </p>
                  <span className="hidden justify-self-end lg:col-span-1 lg:grid lg:size-10 lg:place-items-center lg:rounded-full lg:border lg:border-line lg:transition-colors lg:group-hover:border-electric lg:group-hover:bg-electric lg:group-hover:text-white">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-muted">
            No perfect match? We keep speculative applications on file for 12 months.{" "}
            <Link href="/contact" className="text-ink underline underline-offset-2">
              Introduce yourself
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-obsidian text-warm">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-white/60">Hiring process</p>
              <h2 className="display mt-5 text-[clamp(2.7rem,5vw,5rem)]">
                No gauntlet.
                <br />
                A conversation.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
                We want to know how you think and what it is like to work with you. You should want
                to know the same about us.
              </p>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-white/15">
                {[
                  ["Introduction", "30 minutes with a studio lead. Context, your story and your questions."],
                  ["Portfolio conversation", "A deeper look at your work: the decisions, not just the outcome."],
                  ["Working session", "A short, paid exercise or conversation with the team you would join."],
                  ["Offer & references", "Clear terms, mutual references and a start date that works."],
                ].map(([title, body], index) => (
                  <Reveal key={title} delay={index * 0.04}>
                    <div className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-12">
                      <span className="text-[0.6rem] text-white/35 sm:col-span-2">0{index + 1}</span>
                      <h3 className="font-display text-xl tracking-[-0.03em] sm:col-span-4">{title}</h3>
                      <p className="text-sm leading-relaxed text-white/55 sm:col-span-6">{body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-5 text-[0.6rem] tracking-[0.08em] text-white/35 uppercase">
                Typically 2–3 weeks · Accommodations available
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Nothing quite right?"
        title={
          <>
            Exceptional is
            <br />
            not a job title.
          </>
        }
        description="If you think you belong here before a role exists, write to us. We would rather meet you early than wonder later."
        href="/contact"
        label="Introduce yourself"
      />
    </>
  );
}
