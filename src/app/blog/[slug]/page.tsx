import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { CopyLinkButton } from "@/components/blog/copy-link-button";
import { getPost, posts } from "@/data/posts";
import { team } from "@/data/team";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    ...pageMetadata({
      title: post.title,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.image,
      type: "article",
      publishedTime: post.date,
    }),
    authors: [{ name: post.author.name, url: `${siteUrl}/team` }],
    keywords: [post.category, "design", "brand", "creative studio", post.author.name],
  };
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = team.find((member) => member.name === post.author.name);
  const headings = post.content
    .filter((block): block is Extract<typeof block, { type: "heading" }> => block.type === "heading")
    .map((block) => ({ text: block.text, id: slugify(block.text) }));
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const shareUrl = `${siteUrl}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: "Sable", url: siteUrl },
    mainEntityOfPage: shareUrl,
  };

  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="shell pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
            <Breadcrumbs
              items={[
                { label: "Journal", href: "/blog" },
                { label: post.title },
              ]}
            />
            <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3 text-[0.6rem] font-medium tracking-[0.11em] text-muted uppercase">
                  <span className="text-electric dark:text-[#93a4ff]">{post.category}</span>
                  <span className="size-1 rounded-full bg-muted/50" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="size-1 rounded-full bg-muted/50" />
                  <span>{post.readingTime}</span>
                </div>
                <h1 className="display mt-5 max-w-5xl text-balance text-[clamp(3rem,8.5vw,8rem)]">
                  {post.title}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {post.excerpt}
                </p>
                <div className="mt-7 flex items-center gap-3">
                  {author ? (
                    <Image
                      src={author.image}
                      alt=""
                      width={36}
                      height={36}
                      className="size-9 rounded-full object-cover"
                    />
                  ) : null}
                  <div>
                    <p className="text-xs font-semibold">{post.author.name}</p>
                    <p className="text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                      {post.author.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="border-b border-line">
          <div className="shell py-8 sm:py-10">
            <div className="relative aspect-[16/9] overflow-hidden bg-surface sm:aspect-[16/7]">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="shell py-14 sm:py-18 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="order-2 lg:order-1 lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <dl className="grid grid-cols-2 gap-4 border-b border-line pb-5 text-xs lg:grid-cols-1">
                  {[
                    ["Published", formatDate(post.date)],
                    ["Author", post.author.name],
                    ["Category", post.category],
                    ["Reading", post.readingTime],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[0.55rem] tracking-[0.1em] text-muted uppercase">{label}</dt>
                      <dd className="mt-1 font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>

                {headings.length ? (
                  <nav aria-label="Article contents" className="mt-6 border-b border-line pb-5">
                    <p className="text-[0.55rem] font-semibold tracking-[0.12em] text-muted uppercase">
                      In this article
                    </p>
                    <ol className="mt-3 space-y-2 text-xs">
                      {headings.map((heading, index) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="flex gap-2 text-muted transition-colors hover:text-ink"
                          >
                            <span className="text-[0.55rem]">0{index + 1}</span>
                            <span>{heading.text}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <CopyLinkButton />
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.58rem] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-electric"
                  >
                    LinkedIn
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </aside>

            <div className="order-1 max-w-3xl lg:order-2 lg:col-span-7 lg:col-start-5">
              {post.content.map((block, index) => {
                if (block.type === "paragraph") {
                  const firstParagraph = post.content.findIndex((item) => item.type === "paragraph");
                  return (
                    <p
                      key={`${block.type}-${index}`}
                      className={
                        index === firstParagraph
                          ? "mb-6 font-display text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.35] tracking-[-0.025em] text-ink"
                          : "mb-6 text-[0.98rem] leading-[1.85] text-muted"
                      }
                    >
                      {block.text}
                    </p>
                  );
                }
                if (block.type === "heading") {
                  return (
                    <h2
                      key={`${block.type}-${index}`}
                      id={slugify(block.text)}
                      className="display mt-12 mb-5 scroll-mt-28 text-[clamp(1.9rem,3.5vw,2.8rem)]"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={`${block.type}-${index}`}
                      className="my-10 border-l-2 border-electric pl-5 sm:pl-7"
                    >
                      <Quote size={20} aria-hidden="true" className="text-electric" />
                      <p className="display mt-4 text-[clamp(1.5rem,3vw,2.4rem)]">{block.text}</p>
                      {block.attribution ? (
                        <footer className="mt-4 text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                          {block.attribution}
                        </footer>
                      ) : null}
                    </blockquote>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={`${block.type}-${index}`} className="my-8 space-y-3">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <figure key={`${block.type}-${index}`} className="my-10">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                      <Image
                        src={block.src}
                        alt={block.alt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[0.58rem] tracking-[0.08em] text-muted uppercase">
                      {block.caption}
                    </figcaption>
                  </figure>
                );
              })}

              <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                <p className="text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                  Written by {post.author.name}
                </p>
                <ArrowLink href="/blog" variant="outline">
                  Back to journal
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-y border-line bg-surface">
        <div className="shell grid gap-8 py-14 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <p className="eyebrow">Keep reading</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.8rem)]">Two more from the journal.</h2>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-5 sm:items-end">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex max-w-md items-center justify-between gap-5 border-b border-line py-3 text-left"
              >
                <span className="font-display text-lg tracking-[-0.03em] group-hover:text-electric">
                  {item.title}
                </span>
                <ArrowUpRight size={14} className="shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-8 py-14 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <p className="eyebrow">More where that came from</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.8rem)]">Studio notes, occasionally.</h2>
          </div>
          <div className="sm:col-span-5 sm:justify-self-end">
            <NewsletterForm compact />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
