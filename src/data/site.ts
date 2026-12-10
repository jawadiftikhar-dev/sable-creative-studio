export const siteConfig = {
  name: "Sable",
  legalName: "Sable Creative Studio B.V.",
  tagline: "Independent creative studio",
  githubRepo: "https://github.com/jawadiftikhar-dev/sable-creative-studio",
  liveDemo: "https://jawadiftikhar-dev.github.io/sable-creative-studio/",
  author: {
    name: "Jawad Iftikhar",
    website: "https://www.jawadiftikhar.com",
    email: "hello@jawadiftikhar.com",
  },
  description:
    "Sable is an independent creative studio building distinctive brands, digital products and experiences for ambitious organisations.",
  email: "hello@sable.studio",
  newBusinessEmail: "newbusiness@sable.studio",
  phone: "+31 20 240 8840",
  offices: [
    {
      city: "Amsterdam",
      address: "Herengracht 420, 1017 BZ",
      country: "The Netherlands",
      timezone: "CET",
    },
    {
      city: "New York",
      address: "110 Greene Street, New York, NY 10012",
      country: "United States",
      timezone: "ET",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/jawadiftikhar-dev" },
    { label: "Website", href: "https://www.jawadiftikhar.com" },
    { label: "Projects", href: "https://www.jawadiftikhar.com/projects" },
  ],
};

export const studioStats = [
  { value: 14, suffix: "", label: "Years independent" },
  { value: 126, suffix: "", label: "Brands shaped" },
  { value: 31, suffix: "", label: "Awards & honours" },
  { value: 11, suffix: "", label: "Countries reached" },
];

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavMenu = {
  label: string;
  href: string;
  variant: "work" | "studio" | "services" | "insights";
  columns: { title: string; links: NavLink[] }[];
  feature: {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
    image: string;
  };
};

export const navigation: NavMenu[] = [
  {
    label: "Work",
    href: "/portfolio",
    variant: "work",
    columns: [
      {
        title: "Explore",
        links: [
          { label: "All work", href: "/portfolio", description: "Selected projects across brand, product and digital." },
          { label: "Case studies", href: "/case-studies", description: "The thinking, craft and outcomes behind the work." },
          { label: "Clients & partners", href: "/clients", description: "The people and organisations we work with." },
          { label: "Industries", href: "/industries", description: "Sector-specific experience and expertise." },
        ],
      },
      {
        title: "Recognition",
        links: [
          { label: "Testimonials", href: "/testimonials", description: "What it is like to work with Sable." },
          { label: "About the studio", href: "/about", description: "Our story, values and point of view." },
          { label: "Team", href: "/team", description: "The people behind the work." },
        ],
      },
    ],
    feature: {
      eyebrow: "Featured project",
      title: "Aperture Capital",
      description: "A sharper financial brand for a firm built on long-term thinking.",
      href: "/portfolio/aperture-capital",
      image: "/images/work/aperture.jpg",
    },
  },
  {
    label: "Studio",
    href: "/about",
    variant: "studio",
    columns: [
      {
        title: "Inside Sable",
        links: [
          { label: "About us", href: "/about", description: "An independent studio with a point of view." },
          { label: "Our team", href: "/team", description: "Strategists, designers, writers and builders." },
          { label: "Culture", href: "/about#culture", description: "How we work, together and with clients." },
          { label: "Testimonials", href: "/testimonials", description: "In their own words." },
        ],
      },
      {
        title: "Join us",
        links: [
          { label: "Careers", href: "/careers", description: "Open roles and what we offer." },
          { label: "Contact", href: "/contact", description: "Start a conversation with the studio." },
          { label: "Clients & partners", href: "/clients", description: "Long-term relationships, not transactions." },
        ],
      },
    ],
    feature: {
      eyebrow: "Studio notes",
      title: "Small by design. Broad by nature.",
      description: "Senior people, close collaboration and work that earns its place.",
      href: "/about",
      image: "/images/studio/team.jpg",
    },
  },
  {
    label: "Services",
    href: "/services",
    variant: "services",
    columns: [
      {
        title: "Core capabilities",
        links: [
          { label: "Brand strategy", href: "/services/brand-strategy", description: "Positioning, research and narrative." },
          { label: "Visual identity", href: "/services/visual-identity", description: "Distinctive systems built to endure." },
          { label: "Digital products", href: "/services/digital-products", description: "Useful, considered product design." },
          { label: "Web experiences", href: "/services/web-experiences", description: "Editorial, expressive, performant." },
        ],
      },
      {
        title: "Bring it to life",
        links: [
          { label: "Motion & content", href: "/services/motion-content", description: "Systems that move with intent." },
          { label: "Growth & launch", href: "/services/growth-launch", description: "From ready to remarkable." },
          { label: "All services", href: "/services", description: "See how the pieces fit together." },
          { label: "Pricing", href: "/pricing", description: "Engagement models and packages." },
        ],
      },
    ],
    feature: {
      eyebrow: "How we help",
      title: "From first question to final detail.",
      description: "Strategy, identity, product and digital under one roof.",
      href: "/services",
      image: "/images/studio/workspace.jpg",
    },
  },
  {
    label: "Insights",
    href: "/blog",
    variant: "insights",
    columns: [
      {
        title: "Read & explore",
        links: [
          { label: "Journal", href: "/blog", description: "Ideas on brands, design and building." },
          { label: "Resources", href: "/resources", description: "Practical guides and downloadable toolkits." },
          { label: "FAQ", href: "/faq", description: "Straight answers to common questions." },
        ],
      },
      {
        title: "Go deeper",
        links: [
          { label: "Case studies", href: "/case-studies", description: "How the work actually happened." },
          { label: "Pricing", href: "/pricing", description: "Clear starting points and comparisons." },
          { label: "Contact", href: "/contact", description: "Ask us anything." },
        ],
      },
    ],
    feature: {
      eyebrow: "From the journal",
      title: "The quiet power of a narrow brief",
      description: "Why sharper constraints often make more memorable work.",
      href: "/blog/the-quiet-power-of-a-narrow-brief",
      image: "/images/journal/strategy.jpg",
    },
  },
];
