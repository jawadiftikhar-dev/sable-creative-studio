import { faqs } from "@/data/faqs";
import { jobs } from "@/data/jobs";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { resources } from "@/data/resources";
import { services } from "@/data/services";
import { team } from "@/data/team";

export type SearchItem = {
  title: string;
  description: string;
  href: string;
  category: string;
};

const pages: SearchItem[] = [
  { title: "Home", description: "Sable is an independent creative studio for ambitious brands.", href: "/", category: "Page" },
  { title: "About the studio", description: "Our story, values, mission and culture.", href: "/about", category: "Page" },
  { title: "Services", description: "Strategy, identity, product, web, motion and growth.", href: "/services", category: "Page" },
  { title: "Portfolio", description: "Selected work across brand, product and digital.", href: "/portfolio", category: "Page" },
  { title: "Case studies", description: "The challenges, thinking and outcomes behind our work.", href: "/case-studies", category: "Page" },
  { title: "Industries", description: "Sector experience from finance to culture.", href: "/industries", category: "Page" },
  { title: "Team", description: "Meet the people at Sable.", href: "/team", category: "Page" },
  { title: "Clients & partners", description: "The organisations we collaborate with.", href: "/clients", category: "Page" },
  { title: "Testimonials", description: "What clients say about working with Sable.", href: "/testimonials", category: "Page" },
  { title: "Pricing", description: "Engagement models, packages and comparisons.", href: "/pricing", category: "Page" },
  { title: "Careers", description: "Open roles and life at the studio.", href: "/careers", category: "Page" },
  { title: "Journal", description: "Ideas on brands, design, process and building.", href: "/blog", category: "Page" },
  { title: "Resources", description: "Downloadable guides, checklists and toolkits.", href: "/resources", category: "Page" },
  { title: "FAQ", description: "Answers about working together, process, pricing and more.", href: "/faq", category: "Page" },
  { title: "Contact", description: "Start a project or ask a question.", href: "/contact", category: "Page" },
  { title: "Privacy policy", description: "How we handle personal information.", href: "/privacy", category: "Page" },
  { title: "Terms & conditions", description: "Terms for using our website and services.", href: "/terms", category: "Page" },
  { title: "Cookie policy", description: "What cookies we use and how to control them.", href: "/cookies", category: "Page" },
];

export const searchItems: SearchItem[] = [
  ...pages,
  ...services.map((service) => ({
    title: service.title,
    description: service.summary,
    href: `/services/${service.slug}`,
    category: "Service",
  })),
  ...projects.map((project) => ({
    title: project.title,
    description: project.summary,
    href: `/portfolio/${project.slug}`,
    category: "Project",
  })),
  ...projects.map((project) => ({
    title: `${project.title} case study`,
    description: project.intro,
    href: `/case-studies/${project.slug}`,
    category: "Case study",
  })),
  ...posts.map((post) => ({
    title: post.title,
    description: post.excerpt,
    href: `/blog/${post.slug}`,
    category: "Journal",
  })),
  ...resources.map((resource) => ({
    title: resource.title,
    description: resource.summary,
    href: `/resources/${resource.slug}`,
    category: "Resource",
  })),
  ...team.map((member) => ({
    title: member.name,
    description: `${member.role} · ${member.location}`,
    href: `/team#${member.slug}`,
    category: "Team",
  })),
  ...jobs.map((job) => ({
    title: job.title,
    description: `${job.team} · ${job.location} · ${job.type}`,
    href: `/careers/${job.slug}`,
    category: "Career",
  })),
  ...faqs.map((faq) => ({
    title: faq.question,
    description: faq.answer,
    href: "/faq",
    category: "FAQ",
  })),
];
