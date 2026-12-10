export type Project = {
  slug: string;
  number: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  duration: string;
  categories: string[];
  services: string[];
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  solution: string;
  results: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "aperture-capital",
    number: "01",
    title: "Aperture Capital",
    client: "Aperture Capital",
    sector: "Financial services",
    year: "2025",
    duration: "16 weeks",
    categories: ["Brand", "Digital", "Product"],
    services: ["Brand strategy", "Visual identity", "Digital products", "Web experiences"],
    summary: "A financial brand built around clarity, patience and the long view.",
    intro:
      "Aperture Capital backs ambitious companies with patient capital. Its old identity looked like everyone else in finance. The new one behaves like a confident, clear-thinking partner.",
    challenge:
      "Aperture had a strong investment thesis but an indistinct presence. Prospects could not tell what made the firm different, and the team lacked consistent language for describing its value. The digital experience was transactional when it needed to build trust.",
    approach:
      "We interviewed founders, investors and the internal team, then mapped the category's visual and verbal clichés. The central idea became 'the long view, made clear': a brand that reduces complexity without oversimplifying it.",
    solution:
      "A restrained identity pairs a precise wordmark with an aperture-inspired graphic system, editorial typography and a warm, confident palette. The new website turns the firm's point of view into an intuitive journey, supported by a flexible insight platform and a considered investor portal.",
    results: [
      { value: "38%", label: "Increase in qualified enquiries" },
      { value: "2.4×", label: "Longer average site session" },
      { value: "9", label: "Weeks from strategy to launch" },
    ],
    quote: {
      text: "Sable gave us the language and the confidence to show up as ourselves. It feels less like a rebrand and more like a sharper version of the firm we already were.",
      author: "Elise van der Meer",
      role: "Managing Partner, Aperture Capital",
    },
    cover: "/images/work/aperture.jpg",
    coverAlt: "Editorial design materials spread across a studio desk",
    gallery: [
      { src: "/images/work/aperture.jpg", alt: "Aperture brand materials on a desk", caption: "Identity applications and printed matter" },
      { src: "/images/studio/workshop.jpg", alt: "A team workshop in progress", caption: "Strategy workshop with the Aperture team" },
      { src: "/images/studio/abstract.jpg", alt: "Abstract blue texture", caption: "The aperture graphic system in motion" },
    ],
    featured: true,
  },
  {
    slug: "marea",
    number: "02",
    title: "Marea",
    client: "Marea Hotels",
    sector: "Hospitality",
    year: "2024",
    duration: "12 weeks",
    categories: ["Brand", "Digital"],
    services: ["Brand strategy", "Visual identity", "Web experiences", "Motion & content"],
    summary: "A new hospitality brand that feels like a deep breath, not a display of luxury.",
    intro:
      "Marea is a collection of small coastal hotels with a strong sense of place. We built a brand that is warm, tactile and quietly confident, then brought it to life online.",
    challenge:
      "Marea wanted to grow beyond a single property without becoming a generic boutique chain. Each hotel had its own character, but there was no shared thread. The booking experience also felt disconnected from the physical warmth of the stays.",
    approach:
      "We spent time in the hotels, spoke to staff and guests, and looked at what people actually remembered: light, food, long conversations, the walk to the water. The strategy centred on 'the luxury of being at ease'.",
    solution:
      "An expressive serif wordmark, sun-faded colour palette and art-directed photography create an identity with room to breathe. A location-aware website pairs editorial storytelling with a frictionless booking flow, while a motion toolkit gives each property its own rhythm within the family.",
    results: [
      { value: "+46%", label: "Direct booking conversion" },
      { value: "3", label: "Properties launched in one system" },
      { value: "18%", label: "Lower booking abandonment" },
    ],
    quote: {
      text: "They understood the feeling of the place before we could explain it. The brand feels like us on a good day, and the website actually works.",
      author: "Carla Menéndez",
      role: "Founder, Marea Hotels",
    },
    cover: "/images/work/marea.jpg",
    coverAlt: "Warm restaurant interior at Marea",
    gallery: [
      { src: "/images/work/marea.jpg", alt: "Marea restaurant interior", caption: "The physical expression of the brand" },
      { src: "/images/studio/desk.jpg", alt: "Design materials on a studio desk", caption: "Print and stationery system" },
      { src: "/images/studio/collaboration.jpg", alt: "Team collaborating around a table", caption: "Working sessions with the Marea team" },
    ],
    featured: true,
  },
  {
    slug: "northwind",
    number: "03",
    title: "Northwind",
    client: "Northwind Architecture",
    sector: "Architecture & design",
    year: "2025",
    duration: "14 weeks",
    categories: ["Digital", "Brand"],
    services: ["Visual identity", "Web experiences", "Motion & content"],
    summary: "An architecture studio's digital home, built with the same care as its buildings.",
    intro:
      "Northwind makes thoughtful, human buildings. Its website was a flat catalogue of finished images. We created a digital experience that communicates how the studio thinks, not just what it has made.",
    challenge:
      "The practice was winning work through word of mouth but losing the first digital impression. Project photography was beautiful yet hard to navigate, and the site said little about the studio's collaborative process.",
    approach:
      "We treated the website as a designed space. Content was reorganised around projects, ideas and people. The visual system borrowed from architectural drawing: measured grids, annotation, generous white space and a single warm accent.",
    solution:
      "A calm, image-led platform combines large-scale photography with project narratives, process notes and a studio journal. Subtle transitions mirror the experience of moving through a building, while a custom CMS gives the team editorial freedom without breaking the system.",
    results: [
      { value: "2.1×", label: "Increase in project enquiries" },
      { value: "4:32", label: "Average time on site" },
      { value: "100", label: "Accessibility score at launch" },
    ],
    quote: {
      text: "The site feels like our work: considered, unhurried and full of light. They asked better questions than any agency we had worked with.",
      author: "Sam Okonkwo",
      role: "Director, Northwind",
    },
    cover: "/images/work/northwind.jpg",
    coverAlt: "Concrete architectural facade",
    gallery: [
      { src: "/images/work/northwind.jpg", alt: "Northwind architecture project", caption: "Project photography as structure" },
      { src: "/images/studio/workspace.jpg", alt: "Bright studio workspace", caption: "The design language in the studio" },
      { src: "/images/studio/abstract.jpg", alt: "Abstract architectural texture", caption: "Drawing-inspired graphic detail" },
    ],
    featured: true,
  },
  {
    slug: "fieldnote",
    number: "04",
    title: "Fieldnote",
    client: "Fieldnote",
    sector: "Technology & SaaS",
    year: "2024",
    duration: "20 weeks",
    categories: ["Product", "Brand", "Digital"],
    services: ["Brand strategy", "Digital products", "Growth & launch"],
    summary: "A product that turns messy field research into shared understanding.",
    intro:
      "Fieldnote helps research teams capture, organise and share what they learn in the real world. We shaped the product, the brand and the launch as one coherent experience.",
    challenge:
      "The product was powerful but felt like a tool for power users. New teams struggled to see value in the first session, and the interface had grown through feature additions rather than a clear model. The brand had no distinct voice in a crowded category.",
    approach:
      "We ran research with researchers: not just what they do, but how insight moves through a team. The key opportunity was the moment a note becomes shared understanding. We designed around that, with a brand that celebrates careful observation.",
    solution:
      "A focused onboarding flow, a calmer information architecture and a flexible workspace make the product feel immediately useful. The identity pairs a pragmatic sans-serif with a hand-drawn field mark and a warm analytical palette. A launch system carried the story across product, web and sales.",
    results: [
      { value: "61%", label: "Improvement in week-one retention" },
      { value: "34%", label: "Faster time to first insight" },
      { value: "12k", label: "Sign-ups in launch month" },
    ],
    quote: {
      text: "Sable found the simplest version of a complicated product. Our customers finally recognised themselves in it.",
      author: "Nadia Rahman",
      role: "Co-founder & CEO, Fieldnote",
    },
    cover: "/images/work/fieldnote.jpg",
    coverAlt: "Analytics dashboard on a screen",
    gallery: [
      { src: "/images/work/fieldnote.jpg", alt: "Fieldnote product dashboard", caption: "The redesigned research workspace" },
      { src: "/images/studio/desk.jpg", alt: "Product design sketches on a desk", caption: "Early interface exploration" },
      { src: "/images/studio/team.jpg", alt: "A product team working together", caption: "Design sprint with the Fieldnote team" },
    ],
    featured: true,
  },
  {
    slug: "solis",
    number: "05",
    title: "Solis",
    client: "Solis Energy",
    sector: "Energy & climate",
    year: "2023",
    duration: "11 weeks",
    categories: ["Brand", "Digital"],
    services: ["Brand strategy", "Visual identity", "Web experiences", "Growth & launch"],
    summary: "Making community energy feel optimistic, tangible and worth joining.",
    intro:
      "Solis develops community-owned solar projects. Its previous brand spoke to policy experts, not neighbours. We built a warmer, more direct identity and a digital experience that turns interest into participation.",
    challenge:
      "The organisation needed to reach homeowners, local councils and investors with one coherent story. Trust was high in person and low online. The brand also had to avoid the visual sameness of the renewable sector: leaves, gradients, vague promises.",
    approach:
      "We focused on the practical optimism of shared energy: roofs, sunlight, neighbours, bills going down. The strategy positioned Solis as the easiest way to own a piece of something local and useful.",
    solution:
      "A bold solar-yellow accent, clear typography and documentary photography create a brand that feels civic and contemporary. The website simplifies a complex process into three understandable steps, with a project finder and an honest impact dashboard.",
    results: [
      { value: "+72%", label: "Community project applications" },
      { value: "5", label: "Regions launched with one system" },
      { value: "42%", label: "Increase in newsletter sign-ups" },
    ],
    quote: {
      text: "They made something quite technical feel human without dumbing it down. That is a rare balance.",
      author: "Jamie de Vries",
      role: "Communications Director, Solis",
    },
    cover: "/images/work/solis.jpg",
    coverAlt: "Solar panels in afternoon light",
    gallery: [
      { src: "/images/work/solis.jpg", alt: "Solar panels in sunlight", caption: "The source of the story" },
      { src: "/images/studio/abstract.jpg", alt: "Abstract warm graphic texture", caption: "A graphic language drawn from sunlight" },
      { src: "/images/studio/workshop.jpg", alt: "Workshop with community stakeholders", caption: "Co-design with local partners" },
    ],
    featured: false,
  },
  {
    slug: "forma",
    number: "06",
    title: "Forma",
    client: "Forma",
    sector: "Fashion & retail",
    year: "2025",
    duration: "18 weeks",
    categories: ["Brand", "Digital", "Product"],
    services: ["Visual identity", "Web experiences", "Digital products"],
    summary: "A considered wardrobe, translated into a considered digital experience.",
    intro:
      "Forma makes long-lasting clothing in small runs. The brand needed a digital presence as thoughtful as its garments, without the wastefulness of fast fashion's interface patterns.",
    challenge:
      "The existing shop was visually beautiful but slow, hard to navigate and disconnected from the brand's values. Customers loved the product and dreaded the process. International growth required a stronger system.",
    approach:
      "We looked at how people actually shop for investment pieces: slowly, with questions. We designed around fit, material and longevity rather than urgency. The interface gives garments room, and gives people honest information.",
    solution:
      "An editorial commerce system pairs large-scale product imagery with material stories, fit guidance and a quietly capable checkout. The identity uses a precise grid, a flexible monogram and a natural palette. Performance and accessibility were treated as part of the aesthetic.",
    results: [
      { value: "+29%", label: "Conversion rate" },
      { value: "1.2s", label: "Largest contentful paint" },
      { value: "−24%", label: "Returns across first season" },
    ],
    quote: {
      text: "They understood that our customer does not need to be rushed. The experience feels like the clothes: calm, honest and beautifully made.",
      author: "Lena Fischer",
      role: "Creative Director, Forma",
    },
    cover: "/images/work/forma.jpg",
    coverAlt: "Clothing rail in a fashion studio",
    gallery: [
      { src: "/images/work/forma.jpg", alt: "Forma clothing rail", caption: "Product as the protagonist" },
      { src: "/images/studio/workspace.jpg", alt: "Design studio with natural light", caption: "A digital space with room to breathe" },
      { src: "/images/journal/design.jpg", alt: "Design process materials", caption: "Developing the commerce system" },
    ],
    featured: false,
  },
  {
    slug: "cadence",
    number: "07",
    title: "Cadence",
    client: "Cadence Health",
    sector: "Health & wellbeing",
    year: "2024",
    duration: "22 weeks",
    categories: ["Product", "Brand"],
    services: ["Brand strategy", "Digital products", "Motion & content"],
    summary: "A calmer, clearer way to manage long-term health.",
    intro:
      "Cadence supports people living with chronic conditions between appointments. We redesigned the product and identity to feel trustworthy without feeling clinical, and supportive without being patronising.",
    challenge:
      "Users managed important health information across fragmented screens. Clinicians needed reliable overviews. The brand had to earn trust in a category where a single moment of confusion can break confidence. Privacy and accessibility were non-negotiable.",
    approach:
      "We worked alongside patients, nurses and product engineers. Research focused on the emotional texture of the journey: uncertainty, fatigue, small wins. The design principle became 'steady, not sterile'.",
    solution:
      "A modular care timeline, plain-language summaries and a thoughtful notification system make the product easier to live with. The identity balances a human serif with functional colour coding and a gentle motion language used to explain change, never to distract.",
    results: [
      { value: "48%", label: "Fewer missed check-ins" },
      { value: "AA", label: "WCAG accessibility across core flows" },
      { value: "4.8/5", label: "Average user confidence score" },
    ],
    quote: {
      text: "They treated our users with real respect. The product is quieter now, and somehow it does more.",
      author: "Dr Maya Patel",
      role: "Chief Product Officer, Cadence",
    },
    cover: "/images/work/cadence.jpg",
    coverAlt: "Healthcare professional in conversation",
    gallery: [
      { src: "/images/work/cadence.jpg", alt: "Cadence care setting", caption: "Designed around real care moments" },
      { src: "/images/studio/collaboration.jpg", alt: "Team collaboration session", caption: "Co-design with patients and clinicians" },
      { src: "/images/studio/desk.jpg", alt: "Product design workspace", caption: "Building the modular care timeline" },
    ],
    featured: false,
  },
  {
    slug: "orbit",
    number: "08",
    title: "Orbit",
    client: "Orbit Museum",
    sector: "Culture & education",
    year: "2023",
    duration: "13 weeks",
    categories: ["Brand", "Digital"],
    services: ["Visual identity", "Web experiences", "Motion & content"],
    summary: "A science museum brand that invites curiosity instead of demanding attention.",
    intro:
      "Orbit is a museum of science and culture in Copenhagen. We created a playful, intelligent identity and a digital experience that makes a visit feel like the beginning of a question.",
    challenge:
      "The museum wanted to attract younger audiences without alienating long-standing members. Its identity was charming but difficult to apply, and its website buried the most exciting content behind a bland exhibition listing.",
    approach:
      "We spent a day in the museum watching where people lingered. The insight: wonder happens in small collisions, between an object and a person, a fact and a joke. The brand needed to create those collisions quickly.",
    solution:
      "A flexible wordmark can orbit around images, objects and facts. The visual language uses bold type, found diagrams and a bright blue that behaves differently in every context. The website turns exhibitions into stories, with a visit planner that is genuinely useful.",
    results: [
      { value: "+35%", label: "Online ticket purchases" },
      { value: "−41%", label: "Bounce rate on exhibition pages" },
      { value: "1", label: "Identity system for all channels" },
    ],
    quote: {
      text: "They gave us a brand that can be clever, warm and a little strange. It feels exactly like the museum on a good day.",
      author: "Mikkel Sørensen",
      role: "Director, Orbit Museum",
    },
    cover: "/images/work/orbit.jpg",
    coverAlt: "Museum gallery with dramatic light",
    gallery: [
      { src: "/images/work/orbit.jpg", alt: "Orbit museum interior", caption: "The brand in the space" },
      { src: "/images/studio/workshop.jpg", alt: "Workshop with museum team", caption: "Finding the collisions that matter" },
      { src: "/images/studio/abstract.jpg", alt: "Abstract blue graphic", caption: "The orbiting graphic language" },
    ],
    featured: false,
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.flatMap((project) => project.categories))),
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
