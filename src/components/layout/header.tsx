"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Minus, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MegaMenu } from "@/components/layout/mega-menu";
import { SearchDialog } from "@/components/layout/search-dialog";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navigation, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

function Wordmark({
  inverted = false,
  onClick,
}: {
  inverted?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Sable – home"
      className={cn(
        "group inline-flex items-baseline gap-1.5 font-display text-[1.55rem] font-semibold tracking-[-0.075em]",
        inverted ? "text-warm" : "text-ink",
      )}
    >
      Sable
      <span className="text-[0.55rem] font-medium tracking-normal opacity-60">®</span>
      <span className="mb-0.5 size-1.5 rounded-full bg-electric transition-transform duration-300 group-hover:scale-150" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function openSearch() {
    setMobileOpen(false);
    setActiveMenu(null);
    setSearchOpen(true);
  }

  return (
    <>
      <header
        onMouseLeave={() => setActiveMenu(null)}
        className={cn(
          "sticky top-0 z-50 border-b border-line transition-colors duration-300",
          scrolled || activeMenu !== null
            ? "bg-[var(--header)] backdrop-blur-xl"
            : "bg-paper",
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-5 transition-[height] duration-300",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <div className="flex items-center gap-8 xl:gap-12">
            <Wordmark
              onClick={() => {
                setActiveMenu(null);
                setMobileOpen(false);
              }}
            />
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {navigation.map((menu, index) => {
                const isActive = activeMenu === index;
                const isCurrent = pathname === menu.href || pathname.startsWith(`${menu.href}/`);
                return (
                  <div key={menu.label} onMouseEnter={() => setActiveMenu(index)}>
                    <Link
                      href={menu.href}
                      onFocus={() => setActiveMenu(index)}
                      className={cn(
                        "relative flex h-16 items-center px-3 text-[0.7rem] font-semibold tracking-[0.11em] uppercase transition-colors xl:px-4",
                        isActive || isCurrent ? "text-ink" : "text-muted hover:text-ink",
                      )}
                      aria-expanded={isActive}
                      aria-controls={`mega-menu-${index}`}
                      aria-current={pathname === menu.href ? "page" : undefined}
                    >
                      {menu.label}
                      <span
                        className={cn(
                          "absolute bottom-4 left-1/2 size-1 -translate-x-1/2 rounded-full bg-electric transition-opacity",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </Link>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="group flex h-10 items-center gap-2 px-2 text-muted transition-colors hover:text-ink"
              aria-label="Search the site"
              aria-haspopup="dialog"
            >
              <Search size={16} strokeWidth={1.7} aria-hidden="true" />
              <span className="hidden text-[0.64rem] font-semibold tracking-[0.1em] uppercase md:inline">
                Search
              </span>
              <kbd className="hidden border border-line px-1.5 py-0.5 text-[0.54rem] tracking-wide xl:inline">
                ⌘K
              </kbd>
            </button>
            <ThemeToggle className="hidden sm:grid" />
            <a
              href={siteConfig.githubRepo}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center gap-2 border border-line px-3 text-muted transition-colors hover:border-ink/40 hover:text-ink lg:inline-flex"
              aria-label="Download this website on GitHub"
            >
              <Download size={15} aria-hidden="true" />
              <span className="hidden text-[0.62rem] font-semibold tracking-[0.1em] uppercase xl:inline">
                Download
              </span>
            </a>
            <Link
              href="/contact"
              className="hidden h-10 items-center gap-2 bg-ink px-4 text-[0.66rem] font-semibold tracking-[0.12em] text-paper uppercase transition-colors hover:bg-electric hover:text-white xl:inline-flex"
            >
              Start a project
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="grid size-10 place-items-center border border-line text-ink lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {activeMenu !== null ? (
            <motion.div
              id={`mega-menu-${activeMenu}`}
              key={activeMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line shadow-[0_30px_80px_rgba(0,0,0,0.08)] lg:block"
            >
              <MegaMenu
                menu={navigation[activeMenu]}
                onNavigate={() => setActiveMenu(null)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper pt-20 lg:hidden"
          >
            <div className="shell flex min-h-full flex-col pb-12">
              <div className="flex items-center justify-between border-b border-line py-5">
                <span className="eyebrow">Menu</span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={openSearch}
                    className="grid size-10 place-items-center border border-line"
                    aria-label="Search the site"
                  >
                    <Search size={17} />
                  </button>
                </div>
              </div>

              <nav aria-label="Mobile" className="flex-1">
                {navigation.map((menu, index) => {
                  const expanded = mobileSection === index;
                  return (
                    <div key={menu.label} className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setMobileSection(expanded ? null : index)}
                        className="flex w-full items-center justify-between py-5 text-left"
                        aria-expanded={expanded}
                      >
                        <span className="font-display text-3xl tracking-[-0.05em]">{menu.label}</span>
                        <span className="flex items-center gap-3">
                          <span className="text-[0.62rem] tracking-[0.1em] text-muted">
                            0{index + 1}
                          </span>
                          {expanded ? <Minus size={17} /> : <Plus size={17} />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-5 pb-6 sm:grid-cols-2">
                              {menu.columns.map((column) => (
                                <div key={column.title}>
                                  <p className="text-[0.58rem] font-semibold tracking-[0.14em] text-muted uppercase">
                                    {column.title}
                                  </p>
                                  <ul className="mt-2 space-y-1">
                                    {column.links.map((link) => (
                                      <li key={link.href + link.label}>
                                        <Link
                                          href={link.href}
                                          onClick={() => setMobileOpen(false)}
                                          className="block py-1.5 text-sm text-ink/80 transition-colors hover:text-electric"
                                        >
                                          {link.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-8 flex flex-col gap-5">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between bg-ink px-5 py-4 text-[0.68rem] font-semibold tracking-[0.13em] text-paper uppercase"
                >
                  Start a project
                  <ArrowUpRight size={16} />
                </Link>
                <a
                  href={siteConfig.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-line px-5 py-4 text-[0.68rem] font-semibold tracking-[0.13em] uppercase transition-colors hover:border-ink"
                >
                  <span className="flex items-center gap-2">
                    <Download size={14} />
                    Download this website
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <div className="flex flex-wrap items-center justify-between gap-3 text-[0.65rem] tracking-[0.08em] text-muted uppercase">
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  <span>Amsterdam · New York</span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
