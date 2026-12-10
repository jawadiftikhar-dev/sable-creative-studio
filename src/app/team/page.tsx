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
  title: "Our team",
  description:
    "Meet the strategists, designers, writers and builders at Sable – and learn how the studio is led.",
  path: "/team",
  image: "/images/studio/team.jpg",
});

const leadership = team.filter((member) => member.leadership);
const practitioners = team.filter((member) => !member.leadership);

export default function TeamPage() {
  return (
    <>
      <PageHero
        index="07"
        eyebrow="The people"
        title={
          <>
            Different minds.
            <br />
            One <span className="text-electric">table.</span>
          </>
        }
        description="We are strategists, designers, writers and builders. What we share is a preference for close collaboration, honest critique and work that is actually finished."
        breadcrumbs={[{ label: "Team", href: "/team" }]}
        meta={[
          { label: "Team", value: `${team.length} people` },
          { label: "Studios", value: "Amsterdam · New York" },
          { label: "Remote", value: "Where it works" },
          { label: "Languages", value: "Many, English common" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="Leadership"
            title="Direction, in the room."
            description="The people who set the standard and stay close to the work. No hand-off to a mystery team."
          />

          <div className="mt-12 border-t border-line lg:mt-16">
            {leadership.map((member, index) => (
              <Reveal key={member.slug}>
                <article
                  id={member.slug}
                  className="group grid scroll-mt-28 gap-6 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <div
                    className={`relative aspect-[4/5] overflow-hidden bg-surface sm:max-w-xs lg:col-span-3 ${
                      index % 2 === 1 ? "lg:order-3 lg:col-start-10" : ""
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2 lg:col-start-2 lg:row-start-1" : "lg:col-start-5"}`}>
                    <div className="flex items-center gap-4">
                      <span className="text-[0.6rem] tracking-[0.1em] text-muted">
                        0{index + 1}
                      </span>
                      <span className="text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                        {member.location}
                      </span>
                    </div>
                    <h3 className="display mt-4 text-[clamp(2.2rem,4.5vw,4.5rem)]">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-[0.65rem] font-semibold tracking-[0.1em] text-electric uppercase dark:text-[#93a4ff]">
                      {member.role}
                    </p>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                      {member.bio}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="border border-line px-2 py-1 text-[0.55rem] tracking-[0.07em] text-muted uppercase"
                        >
                          {skill}
                        </span>
                      ))}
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
            index="02"
            eyebrow="The studio"
            title="The people making it happen."
            description="Specialists across strategy, design, product and technology, working as one team."
          />
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {practitioners.map((member, index) => (
              <Reveal key={member.slug} delay={(index % 4) * 0.04}>
                <article id={member.slug} className="group scroll-mt-28">
                  <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="border-b border-line py-3">
                    <h3 className="font-display text-xl tracking-[-0.035em]">{member.name}</h3>
                    <p className="mt-0.5 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                      {member.role} · {member.location}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:py-24">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Come work with us</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.7rem,5.4vw,5.6rem)]">
              Good people, making room for more.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-muted">
              We hire for judgement, curiosity and a point of view. If that sounds like you, we
              would like to meet.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ArrowLink href="/careers" variant="solid">
                Open roles
              </ArrowLink>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-1 py-4 text-[0.65rem] font-semibold tracking-[0.1em] uppercase hover:text-electric"
              >
                Say hello
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        eyebrow="Make something with us"
        title={
          <>
            Bring your
            <br />
            whole brain.
          </>
        }
        description="We are always interested in people who can think clearly, make carefully and be kind while doing it."
        href="/careers"
        label="See open roles"
      />
    </>
  );
}
