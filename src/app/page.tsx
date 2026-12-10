import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatBand } from "@/components/ui/stat-band";
import { HomeHero } from "@/components/home/home-hero";
import { SelectedWork } from "@/components/home/selected-work";
import { ServiceShowcase } from "@/components/home/service-showcase";
import { TestimonialSlider } from "@/components/home/testimonial-slider";
import { clientNames } from "@/data/clients";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Independent creative studio",
  description:
    "Sable is an independent creative studio shaping brands, digital products and experiences. The site is also a free Next.js studio website template you can download and customise.",
  path: "/",
});

const featuredProjects = projects.filter((project) => project.featured).slice(0, 4);

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section id="studio" className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">The studio</p>
                <p className="mt-3 text-[0.62rem] tracking-[0.12em] text-muted uppercase">(01)</p>
                <div className="relative mt-8 aspect-[4/5] max-w-xs overflow-hidden bg-surface">
                  <Image
                    src="/images/studio/team.jpg"
                    alt="The Sable team in conversation at the studio"
                    fill
                    sizes="(min-width: 1024px) 24vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 max-w-xs text-[0.62rem] leading-relaxed text-muted">
                  Amsterdam and New York. Senior people, close collaboration, no hand-offs.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-9 lg:pl-10">
              <Reveal>
                <h2 className="display max-w-5xl text-[clamp(2.8rem,7vw,7rem)]">
                  Small by design.
                  <br />
                  Broad by nature.
                </h2>
              </Reveal>
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:max-w-4xl">
                <Reveal delay={0.05}>
                  <p className="text-base leading-relaxed text-ink sm:text-lg">
                    We are Sable, an independent creative studio helping ambitious organisations
                    find the clearest, most distinctive version of themselves.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-sm leading-relaxed text-muted">
                    Strategy, identity, product and digital live under one roof. That means fewer
                    hand-offs, better arguments and a result that holds together everywhere it
                    needs to. We work with people who care about the details and the outcome.
                  </p>
                  <div className="mt-6">
                    <ArrowLink href="/about">More about the studio</ArrowLink>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SelectedWork projects={featuredProjects} />

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="03"
            eyebrow="What we do"
            title="One team. Every part of the story."
            description="From the first question to the final interaction, the work is connected by a single point of view."
            action={<ArrowLink href="/services">All services</ArrowLink>}
          />
          <div className="mt-12 lg:mt-16">
            <ServiceShowcase services={services} />
          </div>
        </div>
      </section>

      <section>
        <div className="shell pt-20 pb-12 sm:pt-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow">A few numbers</p>
              <h2 className="display mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.8rem)]">
                Independent, and still interested.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:justify-self-end">
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Fourteen years of making things, asking better questions and staying close to the
                work.
              </p>
            </Reveal>
          </div>
        </div>
        <StatBand />
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      <section className="border-b border-line py-14">
        <div className="flex items-center gap-5">
          <p className="hidden shrink-0 pl-[clamp(1.25rem,4vw,4.5rem)] text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase md:block">
            Selected clients
          </p>
          <Marquee>
            {clientNames.slice(0, 12).map((client) => (
              <span
                key={client.name}
                className="mx-7 flex items-center gap-7 font-display text-xl tracking-[-0.035em] text-ink/70 sm:mx-10 sm:text-2xl"
              >
                {client.name}
                <span className="size-1.5 rounded-full bg-electric/60" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="04"
            eyebrow="From the journal"
            title="Thinking out loud."
            description="Notes on brands, design, process and the things we keep learning."
            action={<ArrowLink href="/blog">Read the journal</ArrowLink>}
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {posts.slice(0, 2).map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center gap-3 border-b border-line py-4 text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                    <span>{post.category}</span>
                    <span className="size-1 rounded-full bg-muted/50" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <h3 className="mt-4 max-w-xl font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.05] tracking-[-0.04em] transition-colors group-hover:text-electric">
                    {post.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
