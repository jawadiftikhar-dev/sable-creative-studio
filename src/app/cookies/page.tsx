import type { Metadata } from "next";
import { CookiePreferences } from "@/components/legal/cookie-preferences";
import { LegalPage } from "@/components/legal/legal-page";
import { cookieTable, legalDocuments } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie policy",
  description:
    "What cookies Sable uses, why, how long they last and how to change your preferences.",
  path: "/cookies",
});

export default function CookiesPage() {
  const document = legalDocuments.find((item) => item.slug === "cookies")!;

  return (
    <LegalPage document={document}>
      <div id="cookie-inventory" className="scroll-mt-28 border-b border-line py-8">
        <h2 className="font-display text-xl tracking-[-0.035em] sm:text-2xl">Cookie inventory</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <caption className="sr-only">Cookies used on the Sable website</caption>
            <thead>
              <tr className="border-y border-line text-[0.55rem] tracking-[0.1em] text-muted uppercase">
                <th scope="col" className="py-3 pr-4 font-semibold">Name</th>
                <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
                <th scope="col" className="px-4 py-3 font-semibold">Duration</th>
                <th scope="col" className="py-3 pl-4 font-semibold">Type</th>
              </tr>
            </thead>
            <tbody>
              {cookieTable.map((cookie) => (
                <tr key={cookie.name} className="border-b border-line text-xs">
                  <th scope="row" className="py-3 pr-4 font-mono font-normal text-ink">
                    {cookie.name}
                  </th>
                  <td className="px-4 py-3 text-muted">{cookie.purpose}</td>
                  <td className="px-4 py-3 text-muted">{cookie.duration}</td>
                  <td className="py-3 pl-4 text-muted">{cookie.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CookiePreferences />
      </div>
    </LegalPage>
  );
}
