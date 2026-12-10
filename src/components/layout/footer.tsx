import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { siteConfig } from "@/data/site";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Industries", href: "/industries" },
      { label: "Clients & partners", href: "/clients" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Journal", href: "/blog" },
      { label: "Resources", href: "/resources" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Testimonials", href: "/testimonials" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
      { label: "RSS", href: "/feed.xml" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper">
      <div className="shell">
        <div className="flex flex-col gap-3 border-b border-line py-5 text-[0.58rem] font-medium tracking-[0.1em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>Sable · Independent creative studio · Est. 2012</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Amsterdam</span>
            <span>New York</span>
            <span>Working worldwide</span>
          </div>
        </div>

        <div className="grid gap-12 border-b border-line py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">New business & hellos</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-6 flex max-w-full items-start gap-4"
            >
              <span className="display text-[clamp(1.7rem,5vw,4.8rem)] leading-[0.95] transition-colors group-hover:text-electric">
                {siteConfig.email}
              </span>
              <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white sm:size-11">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="link-line transition-colors hover:text-ink"
              >
                {siteConfig.phone}
              </a>
              <span>Mon–Fri · 09:00–18:00 CET</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-[0.62rem] font-medium tracking-[0.1em] text-muted uppercase">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  {social.label}
                  <ArrowUpRight
                    size={11}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <NewsletterForm />
            <p className="mt-5 max-w-sm text-[0.62rem] leading-relaxed text-muted">
              Occasional notes from an independent studio. No noise, no growth hacks, no daily
              urgency.
            </p>
          </div>
        </div>

        <div className="grid gap-10 border-b border-line py-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-ink/80 transition-colors hover:text-electric"
                      >
                        {link.label}
                        <span className="h-px w-0 bg-electric transition-all duration-300 group-hover:w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
            <p className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">
              Studios
            </p>
            <div className="mt-4">
              {siteConfig.offices.map((office, index) => (
                <div
                  key={office.city}
                  className="grid grid-cols-[1.2rem_1fr_auto] gap-3 border-t border-line py-3.5 text-xs"
                >
                  <span className="text-muted">0{index + 1}</span>
                  <div>
                    <p className="font-semibold">{office.city}</p>
                    <p className="mt-1 leading-relaxed text-muted">
                      {office.address}
                      <br />
                      {office.country}
                    </p>
                  </div>
                  <span className="text-[0.55rem] tracking-[0.08em] text-muted uppercase">
                    {office.timezone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.58rem] font-semibold tracking-[0.13em] text-muted uppercase">
              Open source
            </p>
            <p className="mt-1.5 font-display text-lg tracking-[-0.03em]">
              Free to download, adapt and launch.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={siteConfig.githubRepo}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 bg-ink px-4 py-3 text-[0.6rem] font-semibold tracking-[0.1em] text-paper uppercase transition-colors hover:bg-electric hover:text-white"
            >
              <Download size={14} aria-hidden="true" />
              Download source
              <ArrowUpRight
                size={12}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={siteConfig.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line px-4 py-3 text-[0.6rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:border-ink"
            >
              Live demo
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative pt-8 sm:pt-12">
          <div
            aria-hidden="true"
            className="blue-orb absolute right-[6%] bottom-[22%] size-20 rounded-full opacity-90 sm:size-28 lg:size-36"
          />
          <div
            aria-hidden="true"
            className="absolute right-[2%] bottom-[12%] size-32 rounded-full border border-line sm:size-44 lg:size-56"
          />
          <div className="relative z-10 flex items-end justify-between gap-4">
            <Link
              href="/"
              aria-label="Sable – home"
              className="group block"
            >
              <span className="display block text-[clamp(6.2rem,32vw,26rem)] leading-[0.6] transition-transform duration-500 group-hover:-translate-y-1">
                Sable
                <span className="align-top font-sans text-[0.075em] tracking-normal">®</span>
              </span>
            </Link>
            <span className="mb-2 hidden max-w-[9rem] text-right text-[0.56rem] leading-relaxed tracking-[0.08em] text-muted uppercase lg:mb-4 lg:block">
              Independent creative studio
              <br />
              Amsterdam · New York
            </span>
          </div>

          <div className="relative z-10 mt-8 mb-4 border-t border-line pt-5 text-[0.58rem] tracking-[0.06em] text-muted uppercase">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {new Date().getFullYear()} {siteConfig.legalName}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href="/privacy" className="hover:text-ink">Privacy</Link>
                <Link href="/terms" className="hover:text-ink">Terms</Link>
                <Link href="/cookies" className="hover:text-ink">Cookies</Link>
                <a href="#top" className="group inline-flex items-center gap-1.5 text-ink">
                  Back to top
                  <ArrowUp
                    size={11}
                    aria-hidden="true"
                    className="transition-transform group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
            <p className="mt-3 normal-case tracking-normal">
              Built by{" "}
              <a
                href={siteConfig.author.website}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-2 hover:text-electric"
              >
                {siteConfig.author.name}
              </a>{" "}
              ·{" "}
              <a
                href={siteConfig.githubRepo}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-2 hover:text-electric"
              >
                View source on GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
