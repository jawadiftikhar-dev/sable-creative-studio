import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { FaqSearch } from "@/components/faq/faq-search";
import { faqCategories, faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about working with Sable: process, services, pricing, timelines, ownership, support and careers.",
  path: "/faq",
});

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <PageHero
        index="14"
        eyebrow="Questions"
        title={
          <>
            Ask us
            <br />
            <span className="text-electric">anything.</span>
          </>
        }
        description="Practical answers about process, pricing, ownership and what it is like to work together. If yours is not here, write to us."
        breadcrumbs={[{ label: "FAQ", href: "/faq" }]}
        meta={[
          { label: "Answers", value: `${faqs.length} and counting` },
          { label: "Topics", value: `${faqCategories.length - 1} groups` },
          { label: "Search", value: "By words or category" },
          { label: "Still stuck", value: "hello@sable.studio" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-14 sm:py-18 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Reveal>
                <p className="eyebrow">The honest answers</p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                  We have tried to answer the questions we actually get asked, not the ones that
                  make us look good. Search, filter or open one at a time.
                </p>
                <div className="mt-8 border-t border-line pt-5">
                  <p className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                    Cannot find it?
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    We answer real questions within one to two working days.
                  </p>
                  <ArrowLink href="/contact" variant="outline" className="mt-4">
                    Contact us
                  </ArrowLink>
                </div>
                <div className="mt-6 border-t border-line pt-5">
                  <ArrowLink href="/resources" variant="text">
                    Try a resource instead
                  </ArrowLink>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <FaqSearch faqs={faqs} categories={faqCategories} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-electric text-white">
        <div className="shell grid gap-8 py-14 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
              Still curious?
            </p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2.3rem,4.7vw,4.6rem)]">
              A good question is a good place to start.
            </h2>
          </div>
          <div className="sm:col-span-5 sm:justify-self-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              If the answer depends on your situation, it probably does. Tell us the situation.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ArrowLink
                href="/contact"
                className="bg-white text-obsidian hover:bg-obsidian hover:text-white"
                variant="text"
              >
                Ask us directly
              </ArrowLink>
              <ArrowLink
                href="/pricing"
                className="border border-white/30 text-white hover:bg-white hover:text-obsidian"
                variant="text"
              >
                Pricing
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
