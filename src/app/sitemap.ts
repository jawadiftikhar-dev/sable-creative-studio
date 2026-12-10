import type { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { resources } from "@/data/resources";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/portfolio", priority: 0.9 },
    { path: "/case-studies", priority: 0.8 },
    { path: "/industries", priority: 0.7 },
    { path: "/team", priority: 0.7 },
    { path: "/clients", priority: 0.6 },
    { path: "/testimonials", priority: 0.6 },
    { path: "/pricing", priority: 0.7 },
    { path: "/careers", priority: 0.7 },
    { path: "/blog", priority: 0.8 },
    { path: "/resources", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/faq", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/cookies", priority: 0.2 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified: now,
      changeFrequency: (route.path === "/" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/portfolio/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/case-studies/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...jobs.map((job) => ({
      url: `${siteUrl}/careers/${job.slug}`,
      lastModified: new Date(job.posted),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...resources.map((resource) => ({
      url: `${siteUrl}/resources/${resource.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
