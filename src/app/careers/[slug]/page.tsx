import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ApplicationForm } from "@/components/careers/application-form";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getJob, jobs } from "@/data/jobs";
import { siteConfig } from "@/data/site";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Role not found" };
  return pageMetadata({
    title: job.title,
    description: job.summary,
    path: `/careers/${job.slug}`,
    image: "/images/studio/workshop.jpg",
  });
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const otherJobs = jobs.filter((item) => item.slug !== job.slug).slice(0, 3);
  const office =
    siteConfig.offices.find((item) => item.city === job.location) ?? siteConfig.offices[0];
  const validThrough = new Date(job.posted);
  validThrough.setMonth(validThrough.getMonth() + 6);

  const jobJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `<p>${job.description}</p><h2>Responsibilities</h2><ul>${job.responsibilities
      .map((item) => `<li>${item}</li>`)
      .join("")}</ul><h2>Requirements</h2><ul>${job.requirements
      .map((item) => `<li>${item}</li>`)
      .join("")}</ul>`,
    identifier: {
      "@type": "PropertyValue",
      name: "Sable",
      value: job.slug,
    },
    datePosted: job.posted,
    validThrough: validThrough.toISOString(),
    employmentType: job.type === "Contract" ? "CONTRACTOR" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Sable",
      sameAs: siteUrl,
    },
    industry: "Creative services",
    occupationalCategory: job.team,
    url: `${siteUrl}/careers/${job.slug}`,
    directApply: true,
    ...(job.workplace.startsWith("Remote")
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: [
            { "@type": "Country", name: "Netherlands" },
            { "@type": "Country", name: "United States" },
          ],
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress: office.address,
              addressLocality: office.city,
              addressCountry: office.country,
            },
          },
        }),
  };

  return (
    <>
      <PageHero
        index="11"
        eyebrow={`${job.team} · ${job.type}`}
        title={job.title}
        description={job.summary}
        breadcrumbs={[
          { label: "Careers", href: "/careers" },
          { label: job.title },
        ]}
        meta={[
          { label: "Location", value: job.location },
          { label: "Working", value: job.workplace },
          { label: "Salary", value: job.salary },
          { label: "Posted", value: formatDate(job.posted) },
        ]}
        aside={
          <a
            href="#apply"
            className="inline-flex items-center gap-3 border border-line px-5 py-4 text-[0.64rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            Apply now
            <ArrowUpRight size={14} />
          </a>
        }
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.1em] text-muted uppercase hover:text-ink"
              >
                <ArrowLeft size={13} />
                All roles
              </Link>

              <Reveal className="mt-10">
                <p className="eyebrow">The role</p>
                <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.7rem)]">
                  What you will do.
                </h2>
                <p className="mt-7 text-base leading-relaxed text-muted">{job.description}</p>
              </Reveal>

              <Reveal className="mt-12">
                <h3 className="border-b border-line pb-3 text-[0.62rem] font-semibold tracking-[0.13em] uppercase">
                  Responsibilities
                </h3>
                <ul className="mt-5 space-y-3">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-12">
                <h3 className="border-b border-line pb-3 text-[0.62rem] font-semibold tracking-[0.13em] uppercase">
                  What we are looking for
                </h3>
                <ul className="mt-5 space-y-3">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-12">
                <h3 className="border-b border-line pb-3 text-[0.62rem] font-semibold tracking-[0.13em] uppercase">
                  Nice to have, not required
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.niceToHave.map((item) => (
                    <span
                      key={item}
                      className="border border-line px-3 py-2 text-[0.58rem] tracking-[0.07em] text-muted uppercase"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>

              <div className="mt-12 border-t border-line pt-6">
                <p className="text-xs leading-relaxed text-muted">
                  Sable is an equal opportunity employer. We welcome applications regardless of
                  background, identity, disability or age. If you need an adjustment to apply,
                  email{" "}
                  <a href="mailto:careers@sable.studio" className="text-ink underline underline-offset-2">
                    careers@sable.studio
                  </a>
                  .
                </p>
              </div>
            </div>

            <div id="apply" className="scroll-mt-28 lg:col-span-5">
              <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-14 sm:py-16">
          <div className="flex items-end justify-between gap-6">
            <p className="eyebrow">Other roles</p>
            <Link href="/careers" className="text-[0.6rem] tracking-[0.08em] text-muted uppercase hover:text-ink">
              View all
            </Link>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {otherJobs.map((item) => (
              <Link
                key={item.slug}
                href={`/careers/${item.slug}`}
                className="group flex items-center justify-between gap-4 border border-line p-4 transition-colors hover:border-ink/40"
              >
                <span>
                  <span className="block font-display text-lg tracking-[-0.03em] group-hover:text-electric">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[0.56rem] tracking-[0.08em] text-muted uppercase">
                    {item.location} · {item.type}
                  </span>
                </span>
                <ArrowUpRight size={14} className="shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
