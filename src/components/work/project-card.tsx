import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  aspect?: "landscape" | "portrait" | "square";
  className?: string;
};

export function ProjectCard({
  project,
  aspect = "landscape",
  className,
}: ProjectCardProps) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={cn("group block", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-surface",
          aspect === "landscape" && "aspect-[4/3]",
          aspect === "portrait" && "aspect-[4/5]",
          aspect === "square" && "aspect-square",
        )}
      >
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute right-4 bottom-4 grid size-11 translate-y-3 place-items-center rounded-full bg-warm text-obsidian opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={17} aria-hidden="true" />
        </div>
        <span className="absolute top-4 left-4 border border-white/25 bg-black/20 px-2 py-1 text-[0.56rem] tracking-[0.12em] text-white uppercase backdrop-blur-sm">
          {project.categories[0]}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 border-b border-line py-4">
        <div>
          <h3 className="font-display text-xl tracking-[-0.04em] transition-colors group-hover:text-electric sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-[0.62rem] tracking-[0.1em] text-muted uppercase">
            {project.sector} · {project.year}
          </p>
        </div>
        <span className="mt-1 text-[0.6rem] tracking-[0.1em] text-muted">{project.number}</span>
      </div>
    </Link>
  );
}
