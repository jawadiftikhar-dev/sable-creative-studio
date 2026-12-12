export type Job = {
  slug: string;
  title: string;
  team: string;
  location: string;
  workplace: string;
  type: string;
  salary: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  posted: string;
};

export const jobs: Job[] = [
  {
    slug: "senior-brand-designer",
    title: "Senior Brand Designer",
    team: "Design",
    location: "Islamabad",
    workplace: "Hybrid",
    type: "Full-time",
    salary: "Rs 300,000 – Rs 500,000 / month",
    summary:
      "Lead identity projects from first territory to final system, with real ownership of the craft.",
    description:
      "We are looking for a senior brand designer who can move between big ideas and the smallest details. You will lead projects, work directly with clients and help shape how the studio thinks. You should have a strong point of view, a generous way of collaborating and a portfolio of identities that are more than a logo.",
    responsibilities: [
      "Lead visual identity projects across brand, digital and print",
      "Develop and present creative territories with clarity and conviction",
      "Art direct photography, motion and production partners",
      "Mentor mid-level designers and contribute to studio craft",
      "Work closely with strategy and digital teams from brief to handover",
    ],
    requirements: [
      "5+ years of agency or studio experience",
      "A portfolio demonstrating distinctive, systematic identities",
      "Strong typographic and art-direction skills",
      "Comfort presenting to senior clients",
      "Fluency in English; Urdu is a plus but not required",
    ],
    niceToHave: [
      "Motion or 3D skills",
      "Experience in cultural or financial sectors",
      "Workshop facilitation experience",
    ],
    posted: "2026-11-18",
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Digital",
    location: "Islamabad",
    workplace: "Hybrid",
    type: "Full-time",
    salary: "Rs 400,000 – Rs 650,000 / month",
    summary:
      "Shape complex digital products with research rigour, strong interaction design and a systems mindset.",
    description:
      "Our digital team works on products that people rely on: finance platforms, health tools, research software. We need a product designer who is equally comfortable in a research session, a Figma file and a conversation with engineers. Accessibility is not an afterthought here.",
    responsibilities: [
      "Lead UX and UI design for product engagements",
      "Plan and run research, testing and synthesis",
      "Build scalable component systems with engineers",
      "Create clear flows, states and prototypes",
      "Present work with a strong rationale",
    ],
    requirements: [
      "4+ years designing digital products",
      "Strong interaction and visual design skills",
      "Experience with research and usability testing",
      "Working knowledge of accessibility standards",
      "Excellent written communication",
    ],
    niceToHave: [
      "Front-end literacy (HTML, CSS, React)",
      "Experience in health or fintech",
      "Design system governance experience",
    ],
    posted: "2026-11-04",
  },
  {
    slug: "strategy-director",
    title: "Strategy Director",
    team: "Strategy",
    location: "Islamabad",
    workplace: "Hybrid",
    type: "Full-time",
    salary: "Rs 600,000 – Rs 900,000 / month",
    summary:
      "Lead complex strategy engagements and help shape the intellectual direction of the studio.",
    description:
      "This is a senior role for someone who loves the messy middle: too much research, several plausible stories and a client waiting for clarity. You will lead strategy across brand, product and communications, guide a small team and help us keep raising the standard of our thinking.",
    responsibilities: [
      "Lead discovery, positioning and narrative work",
      "Facilitate workshops with senior stakeholders",
      "Write and edit sharp, persuasive strategy documents",
      "Mentor strategists and support new business",
      "Build long-term client relationships",
    ],
    requirements: [
      "8+ years in brand or product strategy",
      "Exceptional writing and facilitation skills",
      "Experience across multiple sectors",
      "Ability to make decisions with incomplete information",
      "A point of view, held lightly",
    ],
    niceToHave: [
      "Agency leadership experience",
      "Research training",
      "Urdu or another regional language",
    ],
    posted: "2026-10-28",
  },
  {
    slug: "motion-designer",
    title: "Motion Designer",
    team: "Design",
    location: "Remote",
    workplace: "Remote (Pakistan time zones)",
    type: "Contract",
    salary: "Rs 20,000 – Rs 35,000 / day",
    summary:
      "Create motion systems, brand idents and content toolkits that feel like they belong to the identity.",
    description:
      "We are expanding our motion practice and looking for a designer who thinks in systems, not just loops. You will work with identity and digital teams to define how brands move, then build assets that clients can actually use.",
    responsibilities: [
      "Develop motion principles and brand idents",
      "Create motion assets for campaigns and digital products",
      "Collaborate with designers, developers and sound partners",
      "Document systems and create usable templates",
      "Support pitches and internal experiments",
    ],
    requirements: [
      "Strong showreel of brand or product motion",
      "Proficiency in After Effects and Figma",
      "Understanding of typography and sound in motion",
      "Ability to work independently across time zones",
      "Experience with design handover",
    ],
    niceToHave: [
      "Cinema 4D or Blender",
      "Basic Lottie or code-based animation",
      "Content production experience",
    ],
    posted: "2026-11-11",
  },
  {
    slug: "design-engineer",
    title: "Design Engineer",
    team: "Digital",
    location: "Islamabad",
    workplace: "Hybrid",
    type: "Full-time",
    salary: "Rs 450,000 – Rs 700,000 / month",
    summary:
      "Bridge design and engineering to build expressive, accessible, fast web experiences.",
    description:
      "You will be the person who makes ambitious interaction ideas real without sacrificing performance or accessibility. Our design engineers work with designers from concept, prototype in code, and own the front-end craft through launch.",
    responsibilities: [
      "Build production front-ends with modern frameworks",
      "Prototype interactions and motion in code",
      "Collaborate on design systems and component APIs",
      "Own accessibility and performance quality",
      "Document and support client teams at handover",
    ],
    requirements: [
      "4+ years of front-end or creative development",
      "Strong HTML, CSS, JavaScript and TypeScript",
      "Experience with React and modern build tools",
      "A sharp eye for visual detail",
      "Knowledge of WCAG and performance profiling",
    ],
    niceToHave: [
      "WebGL or canvas experience",
      "Animation library expertise",
      "CMS and editorial platform experience",
    ],
    posted: "2026-09-16",
  },
];

export const getJob = (slug: string) => jobs.find((job) => job.slug === slug);
