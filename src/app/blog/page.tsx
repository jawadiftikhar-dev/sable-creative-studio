import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/ui/page-hero";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { BlogFilter } from "@/components/blog/blog-filter";
import { postCategories, posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Journal",
  description:
    "Ideas, field notes and honest reflections on brands, design, motion, process and running an independent studio.",
  path: "/blog",
  image: "/images/journal/strategy.jpg",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        index="12"
        eyebrow="The journal"
        title={
          <>
            Thinking
            <br />
            in <span className="text-electric">public.</span>
          </>
        }
        description="Notes on brands, design, process and the things we keep learning. Written by the people doing the work, not a content department."
        breadcrumbs={[{ label: "Journal", href: "/blog" }]}
        meta={[
          { label: "Articles", value: `${posts.length} published` },
          { label: "Topics", value: "Strategy · Design · Craft · Studio" },
          { label: "Cadence", value: "When there is something to say" },
          { label: "Authors", value: "The Sable team" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <BlogFilter posts={posts} categories={postCategories} />
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell grid gap-8 py-16 sm:grid-cols-12 sm:items-end sm:py-20">
          <div className="sm:col-span-7">
            <p className="eyebrow">Studio notes</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.4rem,4.8vw,4.8rem)]">
              A little less noise in your inbox.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Occasional thoughts, new work and useful things we find. No growth hacks, no daily
              urgency.
            </p>
          </div>
          <div className="sm:col-span-5 sm:justify-self-end">
            <NewsletterForm compact />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-14 sm:py-16 sm:grid-cols-12 sm:items-center">
          <p className="text-[0.6rem] font-semibold tracking-[0.13em] text-muted uppercase sm:col-span-3">
            Want something to use?
          </p>
          <p className="font-display text-[clamp(1.5rem,2.8vw,2.4rem)] tracking-[-0.04em] sm:col-span-6">
            The resources library has guides, checklists and templates.
          </p>
          <div className="sm:col-span-3 sm:justify-self-end">
            <ArrowLink href="/resources" variant="outline">
              Browse resources
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
