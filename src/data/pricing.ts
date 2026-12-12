export type PricingPlan = {
  slug: string;
  name: string;
  price: string;
  priceSuffix: string;
  timeline: string;
  description: string;
  idealFor: string;
  features: string[];
  featured: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    slug: "sprint",
    name: "Focused sprint",
    price: "Rs 3.9m",
    priceSuffix: "from",
    timeline: "2–4 weeks",
    description: "A sharp, senior team for one well-defined question or moment.",
    idealFor: "Startups, internal teams and organisations testing a direction.",
    features: [
      "1–2 week discovery",
      "Strategy or design focus",
      "Weekly working sessions",
      "Final presentation and files",
      "Two weeks of follow-up questions",
    ],
    featured: false,
  },
  {
    slug: "studio-project",
    name: "Studio project",
    price: "Rs 13.5m",
    priceSuffix: "from",
    timeline: "8–14 weeks",
    description: "A complete brand, product or digital experience, end to end.",
    idealFor: "Ambitious organisations ready for meaningful change.",
    features: [
      "Full discovery and strategy",
      "Identity or product design system",
      "Digital experience design",
      "Prototyping and testing",
      "Guidelines and team training",
      "60 days of launch support",
    ],
    featured: true,
  },
  {
    slug: "embedded-partner",
    name: "Embedded partner",
    price: "Rs 5.8m",
    priceSuffix: "per month",
    timeline: "3-month minimum",
    description: "Reserved senior creative capacity, integrated with your team.",
    idealFor: "Teams with a pipeline of work and a need for continuity.",
    features: [
      "Dedicated creative director",
      "Monthly planning session",
      "Priority project hours",
      "Design, strategy or digital support",
      "Async collaboration",
      "Quarterly brand review",
    ],
    featured: false,
  },
];

export const comparisonGroups = [
  {
    title: "Strategy",
    rows: [
      { feature: "Stakeholder interviews", values: ["Focused", true, true] },
      { feature: "Research synthesis", values: ["Focused", true, true] },
      { feature: "Positioning platform", values: [false, true, true] },
      { feature: "Naming & verbal identity", values: [false, "Optional", true] },
    ],
  },
  {
    title: "Design",
    rows: [
      { feature: "Creative territories", values: [true, true, true] },
      { feature: "Visual identity system", values: [false, true, true] },
      { feature: "Product or web design", values: ["One surface", true, true] },
      { feature: "Motion principles", values: [false, true, true] },
      { feature: "Brand guidelines", values: [false, true, true] },
    ],
  },
  {
    title: "Digital",
    rows: [
      { feature: "Prototype", values: [false, true, true] },
      { feature: "Front-end development", values: [false, "Quoted", true] },
      { feature: "CMS setup", values: [false, "Quoted", true] },
      { feature: "Analytics & consent", values: [false, true, true] },
      { feature: "Accessibility review", values: ["Basic", true, true] },
    ],
  },
  {
    title: "Support",
    rows: [
      { feature: "Working sessions", values: ["Weekly", "Weekly", "Monthly + async"] },
      { feature: "Team training", values: [false, true, true] },
      { feature: "Post-launch support", values: ["2 weeks", "60 days", "Continuous"] },
      { feature: "Priority scheduling", values: [false, false, true] },
    ],
  },
];

export const pricingAddOns = [
  { name: "Naming sprint", price: "Rs 2.9m", description: "A focused naming process with legal screening support." },
  { name: "Motion toolkit", price: "Rs 2.6m", description: "Brand motion principles, assets and production templates." },
  { name: "Content system", price: "Rs 1.95m", description: "Editorial strategy, templates and a practical tone-of-voice guide." },
  { name: "Accessibility audit", price: "Rs 1.6m", description: "A WCAG review of a live product or site, with prioritised fixes." },
];
