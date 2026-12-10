import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { NavLink, NavMenu } from "@/data/site";
import { cn } from "@/lib/utils";

type MegaMenuProps = {
  menu: NavMenu;
  onNavigate: () => void;
};

function TextLinks({
  links,
  onNavigate,
  inverted = false,
  className,
}: {
  links: NavLink[];
  onNavigate: () => void;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("space-y-1", className)}>
      {links.map((link) => (
        <li key={link.href + link.label}>
          <Link href={link.href} onClick={onNavigate} className="group block py-1.5">
            <span
              className={cn(
                "flex items-center gap-1.5 font-display text-lg tracking-[-0.03em] transition-colors",
                inverted ? "text-warm/85 group-hover:text-white" : "group-hover:text-electric",
              )}
            >
              {link.label}
              <ArrowUpRight
                size={12}
                aria-hidden="true"
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </span>
            {link.description ? (
              <span
                className={cn(
                  "mt-0.5 block max-w-[17rem] text-[0.66rem] leading-relaxed",
                  inverted ? "text-white/40" : "text-muted",
                )}
              >
                {link.description}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function WorkMenu({ menu, onNavigate }: MegaMenuProps) {
  return (
    <div className="bg-surface">
      <div className="shell grid grid-cols-12 gap-8 py-10">
        <Link
          href={menu.feature.href}
          onClick={onNavigate}
          className="group relative col-span-5 aspect-[4/3] overflow-hidden bg-paper"
        >
          <Image
            src={menu.feature.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 32vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 text-white">
            <p className="text-[0.55rem] font-semibold tracking-[0.13em] uppercase">
              {menu.feature.eyebrow}
            </p>
            <p className="mt-1.5 font-display text-2xl tracking-[-0.04em]">{menu.feature.title}</p>
            <p className="mt-1 max-w-xs text-[0.65rem] leading-relaxed text-white/65">
              {menu.feature.description}
            </p>
          </div>
          <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-warm text-obsidian transition-colors group-hover:bg-electric group-hover:text-white">
            <ArrowUpRight size={14} />
          </span>
        </Link>

        <div className="col-span-4 grid grid-cols-2 gap-7">
          {menu.columns.map((column) => (
            <div key={column.title}>
              <p className="border-b border-line pb-2 text-[0.56rem] font-semibold tracking-[0.14em] text-muted uppercase">
                {column.title}
              </p>
              <TextLinks links={column.links} onNavigate={onNavigate} className="mt-2" />
            </div>
          ))}
        </div>

        <div className="col-span-3 flex flex-col justify-between border-l border-line pl-8">
          <div>
            <p className="text-[0.56rem] font-semibold tracking-[0.14em] text-muted uppercase">
              The archive
            </p>
            <p className="display mt-4 text-4xl">
              08
              <br />
              <span className="text-lg tracking-[-0.03em] text-muted">projects in this edit</span>
            </p>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
              Brand, product and digital work across eight sectors.
            </p>
          </div>
          <Link
            href="/portfolio"
            onClick={onNavigate}
            className="group mt-8 inline-flex items-center gap-2 text-[0.58rem] font-semibold tracking-[0.1em] uppercase"
          >
            Browse the archive
            <ArrowRight
              size={13}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

function StudioMenu({ menu, onNavigate }: MegaMenuProps) {
  return (
    <div className="relative overflow-hidden bg-obsidian text-warm">
      <div
        aria-hidden="true"
        className="blue-orb absolute -right-16 -bottom-24 size-64 rounded-full opacity-80"
      />
      <div className="shell relative grid grid-cols-12 gap-8 py-11">
        <div className="col-span-7">
          <p className="eyebrow text-warm">The studio</p>
          <p className="display mt-5 max-w-3xl text-[clamp(2.3rem,4.5vw,4.5rem)]">
            {menu.feature.title}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
            {menu.feature.description}
          </p>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-7">
            {menu.columns.map((column) => (
              <div key={column.title}>
                <p className="border-b border-white/15 pb-2 text-[0.56rem] font-semibold tracking-[0.14em] text-white/40 uppercase">
                  {column.title}
                </p>
                <TextLinks
                  links={column.links}
                  onNavigate={onNavigate}
                  inverted
                  className="mt-2"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-4 col-start-9">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={menu.feature.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 27vw, 100vw"
              className="object-cover opacity-90"
            />
            <span className="absolute top-3 left-3 border border-white/25 bg-black/20 px-2 py-1 text-[0.5rem] tracking-[0.1em] text-white uppercase backdrop-blur-sm">
              Inside Sable
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[0.52rem] tracking-[0.08em] text-white/35 uppercase">
            <span>Amsterdam / New York</span>
            <span>Est. 2012</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesMenu({ menu, onNavigate }: MegaMenuProps) {
  const links = menu.columns.flatMap((column) => column.links);

  return (
    <div className="bg-paper">
      <div className="shell grid grid-cols-12 gap-8 py-10">
        <div className="col-span-8">
          <div className="flex items-end justify-between border-b border-line pb-4">
            <div>
              <p className="eyebrow">Capabilities</p>
              <p className="display mt-3 text-4xl">Pick a door.</p>
            </div>
            <p className="text-[0.55rem] tracking-[0.1em] text-muted uppercase">01 – 08</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8">
            {links.map((link, index) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                onClick={onNavigate}
                className="group flex items-center gap-4 border-b border-line py-3.5"
              >
                <span className="w-6 shrink-0 text-[0.55rem] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[1.15rem] tracking-[-0.03em] transition-colors group-hover:text-electric">
                  {link.label}
                </span>
                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="flex h-full min-h-[17rem] flex-col justify-between bg-electric p-6 text-white">
            <div>
              <p className="text-[0.55rem] font-semibold tracking-[0.13em] text-white/55 uppercase">
                The joined-up studio
              </p>
              <p className="display mt-5 text-[clamp(1.8rem,2.8vw,2.6rem)]">
                One team from first question to final detail.
              </p>
            </div>
            <div>
              <p className="max-w-xs text-[0.68rem] leading-relaxed text-white/65">
                Strategy, identity, product, web, motion and launch under one roof.
              </p>
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="group mt-5 inline-flex items-center gap-2 text-[0.58rem] font-semibold tracking-[0.1em] uppercase"
              >
                Ways to work
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightsMenu({ menu, onNavigate }: MegaMenuProps) {
  return (
    <div className="bg-warm text-obsidian dark:bg-[#1a1a1a] dark:text-warm">
      <div className="shell grid grid-cols-12 gap-8 py-10">
        <div className="col-span-5">
          <Link href={menu.feature.href} onClick={onNavigate} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#ddd] dark:bg-[#242424]">
              <Image
                src={menu.feature.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-[0.55rem] font-semibold tracking-[0.12em] text-electric uppercase dark:text-[#93a4ff]">
              {menu.feature.eyebrow}
            </p>
            <h3 className="mt-1.5 max-w-sm font-display text-2xl leading-[1.02] tracking-[-0.04em]">
              {menu.feature.title}
            </h3>
            <p className="mt-1.5 max-w-sm text-[0.68rem] leading-relaxed text-obsidian/55 dark:text-warm/55">
              {menu.feature.description}
            </p>
          </Link>
        </div>

        <div className="col-span-6 col-start-7">
          <div className="flex items-start justify-between gap-6 border-b border-obsidian/15 pb-5 dark:border-warm/15">
            <div>
              <p className="eyebrow">Insights</p>
              <p className="display mt-3 text-4xl">Ideas worth keeping.</p>
            </div>
            <blockquote className="hidden max-w-[11rem] text-right text-[0.65rem] leading-relaxed text-obsidian/50 xl:block dark:text-warm/50">
              “Stay curious.
              <br />
              Stay specific.”
            </blockquote>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-8">
            {menu.columns.map((column) => (
              <div key={column.title}>
                <p className="pb-2 text-[0.56rem] font-semibold tracking-[0.14em] text-obsidian/45 uppercase dark:text-warm/45">
                  {column.title}
                </p>
                <TextLinks links={column.links} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MegaMenu({ menu, onNavigate }: MegaMenuProps) {
  switch (menu.variant) {
    case "studio":
      return <StudioMenu menu={menu} onNavigate={onNavigate} />;
    case "services":
      return <ServicesMenu menu={menu} onNavigate={onNavigate} />;
    case "insights":
      return <InsightsMenu menu={menu} onNavigate={onNavigate} />;
    case "work":
    default:
      return <WorkMenu menu={menu} onNavigate={onNavigate} />;
  }
}
