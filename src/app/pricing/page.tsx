import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaSection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { comparisonGroups, pricingAddOns, pricingPlans } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Clear starting points for Sable engagements: focused sprints, studio projects and embedded partnerships, plus a full comparison.",
  path: "/pricing",
});

function ComparisonValue({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs">
        <Check size={14} className="text-electric" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
        <Minus size={13} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-xs text-muted">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        index="10"
        eyebrow="Pricing"
        title={
          <>
            Clear starting
            <br />
            <span className="text-electric">points.</span>
          </>
        }
        description="Good work is an investment, and you deserve to know roughly where the conversation begins. Final proposals are fixed after a short discovery."
        breadcrumbs={[{ label: "Pricing", href: "/pricing" }]}
        meta={[
          { label: "Engagements", value: "Sprint · Project · Partner" },
          { label: "Starting from", value: "Rs 3,900,000" },
          { label: "Terms", value: "Milestones or monthly" },
          { label: "Taxes", value: "Excl. applicable taxes" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <Reveal key={plan.slug} delay={index * 0.05}>
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden border p-6 sm:p-8",
                    plan.featured
                      ? "border-obsidian bg-obsidian text-warm"
                      : "border-line bg-surface text-ink",
                  )}
                >
                  {plan.featured ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="blue-orb absolute -right-16 -bottom-16 size-52 rounded-full opacity-70"
                      />
                      <span className="absolute top-6 right-6 border border-white/20 px-2 py-1 text-[0.52rem] tracking-[0.1em] text-white/70 uppercase">
                        Most chosen
                      </span>
                    </>
                  ) : null}
                  <div className="relative z-10">
                    <p
                      className={cn(
                        "text-[0.6rem] font-semibold tracking-[0.14em] uppercase",
                        plan.featured ? "text-white/45" : "text-muted",
                      )}
                    >
                      0{index + 1} · {plan.timeline}
                    </p>
                    <h2 className="mt-8 font-display text-[clamp(2rem,3.6vw,3rem)] leading-none tracking-[-0.05em]">
                      {plan.name}
                    </h2>
                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        plan.featured ? "text-white/55" : "text-muted",
                      )}
                    >
                      {plan.description}
                    </p>
                    <div className={cn("mt-8 flex items-end gap-2 border-b pb-6", plan.featured ? "border-white/15" : "border-line")}>
                      <span className="text-[0.6rem] tracking-[0.1em] uppercase opacity-50">
                        {plan.priceSuffix}
                      </span>
                      <span className="font-display text-[clamp(2.8rem,5vw,4.2rem)] leading-none tracking-[-0.06em]">
                        {plan.price}
                      </span>
                    </div>
                    <p className={cn("mt-5 text-xs", plan.featured ? "text-white/45" : "text-muted")}>
                      <span className="font-semibold text-current">Ideal for:</span> {plan.idealFor}
                    </p>
                    <ul className="mt-7 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-xs leading-relaxed">
                          <Check
                            size={14}
                            aria-hidden="true"
                            className={cn("mt-0.5 shrink-0", plan.featured ? "text-[#93a4ff]" : "text-electric")}
                          />
                          <span className={plan.featured ? "text-white/70" : "text-muted"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/contact?interest=${plan.slug}`}
                    className={cn(
                      "relative z-10 mt-10 flex items-center justify-between gap-3 px-4 py-3.5 text-[0.62rem] font-semibold tracking-[0.11em] uppercase transition-colors",
                      plan.featured
                        ? "bg-warm text-obsidian hover:bg-electric hover:text-white"
                        : "bg-ink text-paper hover:bg-electric hover:text-white",
                    )}
                  >
                    Discuss this engagement
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[0.65rem] leading-relaxed text-muted">
            All figures are starting points in PKR (Rs), excluding applicable taxes and
            third-party costs such as fonts, photography, media or hosting. A written proposal
            confirms scope, team, timing and investment before work begins.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="01"
            eyebrow="Compare"
            title="The detail, side by side."
            description="Not every line matters for every project. This is the honest shape of each engagement."
            size="md"
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <caption className="sr-only">
                Comparison of Sable engagement models: focused sprint, studio project and embedded
                partner
              </caption>
              <thead>
                <tr className="border-y border-line">
                  <th scope="col" className="w-[38%] py-4 pr-4 text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    Included
                  </th>
                  {pricingPlans.map((plan) => (
                    <th
                      key={plan.slug}
                      scope="col"
                      className="px-4 py-4 font-display text-lg tracking-[-0.03em]"
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonGroups.map((group) => (
                  <Fragment key={group.title}>
                    <tr>
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="pt-8 pb-2 text-[0.58rem] font-semibold tracking-[0.14em] text-electric uppercase dark:text-[#93a4ff]"
                      >
                        {group.title}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.feature} className="border-b border-line">
                        <th scope="row" className="py-3.5 pr-4 text-xs font-normal text-ink">
                          {row.feature}
                        </th>
                        {row.values.map((value, index) => (
                          <td key={`${row.feature}-${index}`} className="px-4 py-3.5">
                            <ComparisonValue value={value} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell py-20 sm:py-24 lg:py-28">
          <SectionHeading
            index="02"
            eyebrow="Add-ons"
            title="The extra pair of hands."
            description="Focused pieces that can join a project or stand alone."
            size="md"
          />
          <div className="mt-10 grid gap-x-8 gap-y-0 border-t border-line sm:grid-cols-2">
            {pricingAddOns.map((addOn, index) => (
              <Reveal key={addOn.name} delay={(index % 2) * 0.04}>
                <div className="flex items-start gap-5 border-b border-line py-5">
                  <span className="w-6 shrink-0 text-[0.58rem] text-muted">
                    0{index + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl tracking-[-0.03em]">{addOn.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{addOn.description}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium">{addOn.price}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-14 sm:grid-cols-12 sm:items-center">
          <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-muted uppercase sm:col-span-3">
            Still wondering?
          </p>
          <p className="font-display text-[clamp(1.5rem,2.7vw,2.3rem)] tracking-[-0.04em] sm:col-span-6">
            The FAQ covers the practical questions. A conversation covers the rest.
          </p>
          <div className="flex flex-wrap gap-3 sm:col-span-3 sm:justify-end">
            <ArrowLink href="/faq" variant="outline">
              Read FAQ
            </ArrowLink>
            <ArrowLink href="/contact" variant="solid">
              Ask us
            </ArrowLink>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Plan the right shape"
        title={
          <>
            Not sure which
            <br />
            engagement fits?
          </>
        }
        description="Describe the problem. We will suggest a sprint, a project, a partner model, or the honest answer that we are not right for it."
      />
    </>
  );
}
