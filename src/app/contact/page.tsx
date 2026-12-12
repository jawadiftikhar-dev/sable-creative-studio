import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactFormWithInterest } from "@/components/contact/contact-form";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Sable or ask a question. Based in Islamabad, Pakistan, working worldwide.",
  path: "/contact",
  image: "/images/studio/desk.jpg",
});

const enquiryRoutes = [
  { label: "New business", email: siteConfig.newBusinessEmail, note: "Projects, partnerships, pitches." },
  { label: "General", email: siteConfig.email, note: "Everything else, including press." },
  { label: "Careers", email: siteConfig.email, note: "Roles, fellowships, introductions." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="13"
        eyebrow="Contact"
        title={
          <>
            Tell us
            <br />
            what is <span className="text-electric">real.</span>
          </>
        }
        description="A new project, a difficult question, a partnership, or just a good conversation. We read every message ourselves."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        meta={[
          { label: "Response", value: "1–2 working days" },
          { label: "Studio", value: "Islamabad, Pakistan" },
          { label: "Timezone", value: "PKT · UTC+5" },
          { label: "Working", value: "Worldwide, remotely" },
        ]}
      />

      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <p className="eyebrow">Direct lines</p>
                  <div className="mt-6 space-y-5 border-t border-line pt-5">
                    <a href={`mailto:${siteConfig.email}`} className="group flex items-start gap-3">
                      <Mail size={15} className="mt-1 shrink-0 text-muted" />
                      <span>
                        <span className="block text-[0.58rem] tracking-[0.1em] text-muted uppercase">
                          Email
                        </span>
                        <span className="mt-1 flex items-center gap-1.5 text-sm group-hover:text-electric">
                          {siteConfig.email}
                          <ArrowUpRight size={12} />
                        </span>
                      </span>
                    </a>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="group flex items-start gap-3">
                      <Phone size={15} className="mt-1 shrink-0 text-muted" />
                      <span>
                        <span className="block text-[0.58rem] tracking-[0.1em] text-muted uppercase">
                          Phone
                        </span>
                        <span className="mt-1 block text-sm group-hover:text-electric">
                          {siteConfig.phone}
                        </span>
                      </span>
                    </a>
                    <div className="flex items-start gap-3">
                      <Clock size={15} className="mt-1 shrink-0 text-muted" />
                      <span>
                        <span className="block text-[0.58rem] tracking-[0.1em] text-muted uppercase">
                          Studio hours
                        </span>
                        <span className="mt-1 block text-sm">Mon–Fri, 09:00–18:00 PKT</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-9 grid gap-5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-1">
                    {siteConfig.offices.map((office) => (
                      <div key={office.city} className="flex items-start gap-3">
                        <MapPin size={15} className="mt-1 shrink-0 text-muted" />
                        <div>
                          <p className="text-[0.6rem] font-semibold tracking-[0.1em] uppercase">
                            {office.city}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {office.address}
                            <br />
                            {office.country}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-9 border-t border-line pt-5">
                    <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">
                      Route it properly
                    </p>
                    <div className="mt-3 divide-y divide-line">
                      {enquiryRoutes.map((route) => (
                        <a
                          key={route.label}
                          href={`mailto:${route.email}`}
                          className="group flex items-center justify-between gap-3 py-3"
                        >
                          <span>
                            <span className="block text-xs font-medium">{route.label}</span>
                            <span className="mt-0.5 block text-[0.58rem] text-muted">{route.note}</span>
                          </span>
                          <ArrowUpRight
                            size={13}
                            className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                          />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 bg-electric p-5 text-white">
                    <p className="text-[0.58rem] font-semibold tracking-[0.12em] uppercase text-white/60">
                      What happens next
                    </p>
                    <ol className="mt-3 space-y-2 text-xs leading-relaxed text-white/80">
                      <li>01 · We read your note.</li>
                      <li>02 · We reply with questions or a call.</li>
                      <li>03 · If it fits, we shape a proposal.</li>
                    </ol>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.06} className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="border border-line bg-surface p-8 text-sm text-muted">
                    Preparing the enquiry form…
                  </div>
                }
              >
                <ContactFormWithInterest />
              </Suspense>
              <p className="mt-4 max-w-xl text-[0.65rem] leading-relaxed text-muted">
                By sending an enquiry you agree to our{" "}
                <Link href="/privacy" className="text-ink underline underline-offset-2">
                  privacy policy
                </Link>
                . We do not add you to a mailing list without asking.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell grid gap-6 py-12 sm:grid-cols-12 sm:items-center">
          <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-muted uppercase sm:col-span-3">
            Before you write
          </p>
          <p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] tracking-[-0.04em] sm:col-span-6">
            Many practical questions already have an answer.
          </p>
          <div className="flex gap-3 sm:col-span-3 sm:justify-end">
            <ArrowLink href="/faq" variant="outline">
              Read the FAQ
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
