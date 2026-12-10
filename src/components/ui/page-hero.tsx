import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: { label: string; value: string }[];
  breadcrumbs?: BreadcrumbItem[];
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  index,
  eyebrow,
  title,
  description,
  meta,
  breadcrumbs,
  aside,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("border-b border-line", className)}>
      <div className="shell pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : <span />}
          {index ? (
            <span className="text-[0.65rem] font-medium tracking-[0.16em] text-muted">({index})</span>
          ) : null}
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="display mt-5 text-balance text-[clamp(3.25rem,10vw,9.5rem)]">
              {title}
            </h1>
          </div>
          {aside ? <div className="lg:col-span-3 lg:justify-self-end">{aside}</div> : null}
        </div>

        {description ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-12 sm:items-start">
            <div className="hidden sm:block sm:col-span-3" />
            <div className="max-w-2xl text-base leading-relaxed text-muted sm:col-span-7 sm:text-lg">
              {description}
            </div>
          </div>
        ) : null}

        {meta ? (
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4 lg:mt-16">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-[0.62rem] font-medium tracking-[0.14em] text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {children}
      </div>
    </section>
  );
}
