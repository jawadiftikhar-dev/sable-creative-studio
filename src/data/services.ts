export type Service = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
  description: string[];
  capabilities: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  outcomes: { value: string; label: string }[];
  image: string;
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    slug: "brand-strategy",
    number: "01",
    title: "Brand strategy",
    kicker: "Find the sharpest version of what is already true.",
    summary:
      "A clear point of view, expressed in a way people can understand, remember and choose.",
    description: [
      "Strategy at Sable is not a deck that dies in a drive. It is the decision-making framework that gives a business its voice, its priorities and its confidence.",
      "We combine research, commercial context and honest conversation to find the tension your brand can own. Then we turn that into language your whole organisation can use.",
    ],
    capabilities: [
      "Research & insight synthesis",
      "Category and competitor mapping",
      "Positioning & value proposition",
      "Messaging architecture",
      "Naming & verbal identity",
      "Tone of voice",
      "Brand workshops",
      "Internal brand alignment",
    ],
    deliverables: [
      "Strategy platform",
      "Audience and category insights",
      "Messaging framework",
      "Naming shortlist with rationale",
      "Workshop toolkit",
    ],
    process: [
      { title: "Immerse", description: "Interviews, desk research and a close read of the business context." },
      { title: "Distil", description: "We find the few ideas with the most energy and test them against reality." },
      { title: "Define", description: "Positioning, narrative and language shaped into a usable platform." },
      { title: "Embed", description: "Workshops and tools to make the strategy part of everyday decisions." },
    ],
    outcomes: [
      { value: "4–8", label: "Weeks to a strategy platform" },
      { value: "1", label: "Shared point of view" },
      { value: "∞", label: "Decisions made easier" },
    ],
    image: "/images/journal/strategy.jpg",
    relatedProjects: ["aperture-capital", "solis", "forma"],
  },
  {
    slug: "visual-identity",
    number: "02",
    title: "Visual identity",
    kicker: "Distinctive at a glance. Durable for years.",
    summary:
      "A complete visual language built from a strong idea, not a trend cycle.",
    description: [
      "We design identities that can live everywhere: a tiny app icon, a building-sized poster, a legal document, a moment of delight. Distinctiveness matters, but so does usefulness.",
      "Every element is considered as part of a system. Type, colour, image, motion and sound are developed together, then documented so your team can carry them forward with confidence.",
    ],
    capabilities: [
      "Identity concepts & systems",
      "Logotype and wordmark design",
      "Typography & colour",
      "Art direction",
      "Illustration & iconography",
      "Motion principles",
      "Brand guidelines",
      "Design system foundations",
    ],
    deliverables: [
      "Primary and secondary identity",
      "Typography and colour system",
      "Art direction toolkit",
      "Motion and sound principles",
      "Guidelines and asset library",
    ],
    process: [
      { title: "Territories", description: "We explore distinct visual worlds rooted in the strategy." },
      { title: "Design", description: "One direction is refined until every element earns its place." },
      { title: "Systemise", description: "The identity becomes a flexible kit, not a single lock-up." },
      { title: "Handover", description: "Templates, files and guidelines your team can actually use." },
    ],
    outcomes: [
      { value: "6–12", label: "Weeks for a full identity" },
      { value: "360°", label: "From icon to environment" },
      { value: "1", label: "Coherent visual language" },
    ],
    image: "/images/journal/design.jpg",
    relatedProjects: ["marea", "orbit", "northwind"],
  },
  {
    slug: "digital-products",
    number: "03",
    title: "Digital products",
    kicker: "Useful first. Beautiful because of it.",
    summary:
      "Product experiences that make complex things feel clear, capable and human.",
    description: [
      "We work with product teams to solve real problems: onboarding, information architecture, data-heavy workflows, accessibility, design systems and the thousand small decisions that shape how a product feels.",
      "Our approach is collaborative and evidence-led. We prototype early, put ideas in front of people, and design with engineering realities in the room.",
    ],
    capabilities: [
      "Product strategy",
      "UX research & usability testing",
      "Information architecture",
      "Interface design",
      "Design systems",
      "Interactive prototyping",
      "Accessibility reviews",
      "Front-end direction",
    ],
    deliverables: [
      "Product principles",
      "Journey maps and flows",
      "High-fidelity interface designs",
      "Component library",
      "Prototype and usability findings",
    ],
    process: [
      { title: "Frame", description: "Define the user problem, business goal and constraints together." },
      { title: "Explore", description: "Flows and prototypes tested with real people, early." },
      { title: "Design", description: "Detailed interfaces, states and a system that scales." },
      { title: "Ship", description: "Close support through build, QA and the first release." },
    ],
    outcomes: [
      { value: "2×", label: "Faster product decisions" },
      { value: "AA", label: "Accessibility built in" },
      { value: "1", label: "System, not screens" },
    ],
    image: "/images/studio/desk.jpg",
    relatedProjects: ["fieldnote", "cadence", "aperture-capital"],
  },
  {
    slug: "web-experiences",
    number: "04",
    title: "Web experiences",
    kicker: "Editorial thinking, engineered properly.",
    summary:
      "Websites that feel like something, work for everyone and earn their keep.",
    description: [
      "The web is still the most interesting canvas a brand has. We design and build sites that balance expression with clarity, and ambition with performance.",
      "From content strategy to interaction design, front-end craft and analytics, we handle the whole experience. The result is a site your team can run and your audience wants to spend time in.",
    ],
    capabilities: [
      "Creative direction",
      "Content strategy & copy",
      "UX and information architecture",
      "Visual & interaction design",
      "Front-end development",
      "CMS architecture",
      "Accessibility & performance",
      "SEO foundations",
    ],
    deliverables: [
      "Experience concept",
      "Responsive design system",
      "Production front-end",
      "CMS and editorial guidance",
      "Performance and accessibility report",
    ],
    process: [
      { title: "Orient", description: "Audience, content and commercial goals, in the open." },
      { title: "Concept", description: "A distinctive experience idea, tested from mobile up." },
      { title: "Build", description: "Design and development in one tight loop, with real content." },
      { title: "Launch", description: "QA, analytics, training and a considered go-live." },
    ],
    outcomes: [
      { value: "90+", label: "Lighthouse performance target" },
      { value: "100%", label: "Keyboard navigable" },
      { value: "1", label: "Team owning it after launch" },
    ],
    image: "/images/studio/workspace.jpg",
    relatedProjects: ["northwind", "solis", "forma"],
  },
  {
    slug: "motion-content",
    number: "05",
    title: "Motion & content",
    kicker: "Make the brand move like it means it.",
    summary:
      "A coherent world of motion, image and words that brings the identity to life.",
    description: [
      "Motion is not decoration. It is how a brand behaves over time. We define the principles, rhythms and small rituals that make every touchpoint feel related.",
      "Our content practice spans art direction, campaign concepts, copy, photography direction and production toolkits, built for teams who need to move quickly without losing the plot.",
    ],
    capabilities: [
      "Motion principles & systems",
      "Brand idents and transitions",
      "Campaign concepts",
      "Art direction",
      "Photography direction",
      "Copywriting",
      "Social toolkits",
      "Content production systems",
    ],
    deliverables: [
      "Motion language",
      "Campaign toolkit",
      "Art direction guide",
      "Content templates",
      "Production-ready assets",
    ],
    process: [
      { title: "Listen", description: "Understand the brand's pace, character and audience context." },
      { title: "Choreograph", description: "Define the principles before the pixels." },
      { title: "Create", description: "Build a flagship expression and a flexible family around it." },
      { title: "Enable", description: "Templates and guidance for consistent, fast production." },
    ],
    outcomes: [
      { value: "1", label: "Recognisable motion language" },
      { value: "6+", label: "Ready-to-use formats" },
      { value: "Fast", label: "Content without dilution" },
    ],
    image: "/images/studio/abstract.jpg",
    relatedProjects: ["orbit", "marea", "cadence"],
  },
  {
    slug: "growth-launch",
    number: "06",
    title: "Growth & launch",
    kicker: "The work starts working the day it ships.",
    summary:
      "A considered launch plan that turns a new brand into a living, adopted system.",
    description: [
      "A launch is not a countdown post. It is an operational moment: your team needs to know what changed, your audience needs a reason to care, and your channels need something worth sharing.",
      "We connect brand, content, digital and measurement so the first ninety days create momentum rather than loose ends.",
    ],
    capabilities: [
      "Launch strategy & planning",
      "Brand activation",
      "Campaign concepts",
      "Website analytics",
      "Experimentation roadmaps",
      "Sales enablement",
      "Internal communications",
      "Measurement frameworks",
    ],
    deliverables: [
      "Launch roadmap",
      "Campaign toolkit",
      "Internal activation plan",
      "Analytics dashboard",
      "90-day measurement plan",
    ],
    process: [
      { title: "Baseline", description: "Where you are, what is measured and what success means." },
      { title: "Plan", description: "Audiences, moments, channels and the role of each asset." },
      { title: "Activate", description: "Launch with the team, not around them." },
      { title: "Learn", description: "Read the signals and improve while the energy is high." },
    ],
    outcomes: [
      { value: "90", label: "Days of supported momentum" },
      { value: "1", label: "Measurement truth" },
      { value: "Aligned", label: "Teams saying the same thing" },
    ],
    image: "/images/studio/collaboration.jpg",
    relatedProjects: ["aperture-capital", "fieldnote", "solis"],
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
