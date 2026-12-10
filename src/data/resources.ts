export type Resource = {
  slug: string;
  title: string;
  category: string;
  format: string;
  pages: number;
  summary: string;
  description: string;
  file: string;
  inside: string[];
  featured: boolean;
};

export const resources: Resource[] = [
  {
    slug: "brand-clarity-workbook",
    title: "The brand clarity workbook",
    category: "Brand",
    format: "PDF workbook",
    pages: 5,
    summary: "A practical set of prompts to find the sharpest version of your brand's story.",
    description:
      "Use this workbook alone or with your leadership team. It moves from evidence to instinct to language, with space for the uncomfortable questions that make a brand more useful.",
    file: "/resources/brand-clarity-workbook.pdf",
    inside: [
      "A one-page brand snapshot",
      "Audience and tension prompts",
      "Positioning statement builder",
      "Messaging hierarchy exercise",
      "A decision checklist",
    ],
    featured: true,
  },
  {
    slug: "website-launch-checklist",
    title: "The website launch checklist",
    category: "Digital",
    format: "PDF checklist",
    pages: 5,
    summary: "The unglamorous details that separate a launch from a scramble.",
    description:
      "From redirects and metadata to analytics, accessibility and the post-launch week, this is the checklist we use inside the studio before a site goes live.",
    file: "/resources/website-launch-checklist.pdf",
    inside: [
      "Content and CMS checks",
      "Technical SEO essentials",
      "Analytics and consent",
      "Accessibility smoke test",
      "Launch-day and post-launch plan",
    ],
    featured: true,
  },
  {
    slug: "design-system-field-guide",
    title: "Design system field guide",
    category: "Design",
    format: "PDF guide",
    pages: 5,
    summary: "A clear-eyed guide to building systems people actually use.",
    description:
      "This guide covers the decisions behind a useful design system: tokens, components, documentation, governance and the taste that holds it all together.",
    file: "/resources/design-system-field-guide.pdf",
    inside: [
      "System principles and scope",
      "Token and component anatomy",
      "Documentation patterns",
      "Governance models",
      "A maturity self-assessment",
    ],
    featured: false,
  },
  {
    slug: "narrative-pitch-template",
    title: "The narrative pitch template",
    category: "Strategy",
    format: "PDF template",
    pages: 5,
    summary: "A structure for pitches that persuade without shouting.",
    description:
      "A flexible narrative structure for new business, internal proposals and investor conversations. It is built around clarity, evidence and a reason to believe.",
    file: "/resources/narrative-pitch-template.pdf",
    inside: [
      "Audience and stakes",
      "The problem frame",
      "Insight to idea",
      "The plan and proof",
      "The ask and next step",
    ],
    featured: false,
  },
  {
    slug: "accessibility-quick-audit",
    title: "Accessibility quick audit",
    category: "Digital",
    format: "PDF toolkit",
    pages: 5,
    summary: "A practical first pass for teams who want to build more inclusive products.",
    description:
      "A non-technical and technical audit checklist covering keyboard access, contrast, semantics, motion, forms and content. Designed to be used, not filed away.",
    file: "/resources/accessibility-quick-audit.pdf",
    inside: [
      "Keyboard and focus review",
      "Colour and contrast checks",
      "Semantic structure guidance",
      "Form and error patterns",
      "A findings template",
    ],
    featured: false,
  },
  {
    slug: "naming-workshop-kit",
    title: "Naming workshop kit",
    category: "Brand",
    format: "PDF kit",
    pages: 5,
    summary: "A facilitated workshop for generating and testing names with a team.",
    description:
      "A complete session plan with exercises, timing, prompts and a scorecard. Built for teams who need a shortlist, not 200 options on a wall.",
    file: "/resources/naming-workshop-kit.pdf",
    inside: [
      "A 90-minute workshop agenda",
      "Warm-up and territory exercises",
      "Name generation prompts",
      "A friction-based scorecard",
      "Decision and next-step guide",
    ],
    featured: false,
  },
];

export const resourceCategories = [
  "All",
  ...Array.from(new Set(resources.map((resource) => resource.category))),
];

export const getResource = (slug: string) =>
  resources.find((resource) => resource.slug === slug);
