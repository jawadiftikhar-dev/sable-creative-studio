import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { legalDocuments } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Sable Creative Studio collects, uses, shares and protects personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const document = legalDocuments.find((item) => item.slug === "privacy")!;
  return <LegalPage document={document} />;
}
