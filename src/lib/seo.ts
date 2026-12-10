import type { Metadata } from "next";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sable.studio"
).replace(/\/$/, "");

const defaultImage = "/og.png";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image = defaultImage,
  type = "website",
  publishedTime,
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      types: { "application/rss+xml": `${siteUrl}/feed.xml` },
    },
    openGraph: {
      title: `${title} | Sable`,
      description,
      url: canonical,
      siteName: "Sable",
      locale: "en_GB",
      type,
      images: [
        {
          url: image,
          alt: `${title} – Sable`,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Sable`,
      description,
      images: [image],
    },
  };
}
