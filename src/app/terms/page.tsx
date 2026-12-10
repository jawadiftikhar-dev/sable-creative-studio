import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { legalDocuments } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & conditions",
  description:
    "The terms that apply to the Sable website, proposals and creative services.",
  path: "/terms",
});

export default function TermsPage() {
  const document = legalDocuments.find((item) => item.slug === "terms")!;
  return <LegalPage document={document} />;
}
