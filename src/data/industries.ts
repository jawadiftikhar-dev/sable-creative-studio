export type Industry = {
  slug: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  projectSlug: string;
  image: string;
  stat: { value: string; label: string };
};

export const industries: Industry[] = [
  {
    slug: "financial-services",
    number: "01",
    title: "Financial services",
    description:
      "For firms where trust is the product. We make complex propositions clear without sanding away the substance.",
    capabilities: ["Positioning", "Investor experience", "Digital products", "Regulatory-aware design"],
    projectSlug: "aperture-capital",
    image: "/images/work/aperture.jpg",
    stat: { value: "38%", label: "More qualified enquiries for Aperture" },
  },
  {
    slug: "hospitality-travel",
    number: "02",
    title: "Hospitality & travel",
    description:
      "Brands people choose with their imagination first. We build warmth, place and a booking experience that gets out of the way.",
    capabilities: ["Brand identity", "Art direction", "Booking experiences", "Content systems"],
    projectSlug: "marea",
    image: "/images/work/marea.jpg",
    stat: { value: "+46%", label: "Direct bookings for Marea" },
  },
  {
    slug: "architecture-design",
    number: "03",
    title: "Architecture & design",
    description:
      "Practices whose work deserves more than a portfolio grid. We translate process, material and point of view into digital space.",
    capabilities: ["Editorial web", "Identity systems", "Content architecture", "Photography direction"],
    projectSlug: "northwind",
    image: "/images/work/northwind.jpg",
    stat: { value: "2.1×", label: "Project enquiries for Northwind" },
  },
  {
    slug: "technology-saas",
    number: "04",
    title: "Technology & SaaS",
    description:
      "Products full of potential and complexity. We find the human model underneath, then design for clarity and adoption.",
    capabilities: ["Product strategy", "UX research", "Interface systems", "Launch"],
    projectSlug: "fieldnote",
    image: "/images/work/fieldnote.jpg",
    stat: { value: "61%", label: "Better week-one retention at Fieldnote" },
  },
  {
    slug: "energy-climate",
    number: "05",
    title: "Energy & climate",
    description:
      "Important work that needs to feel relevant, not worthy. We make climate propositions tangible and participation easy.",
    capabilities: ["Brand strategy", "Public-facing digital", "Impact storytelling", "Campaigns"],
    projectSlug: "solis",
    image: "/images/work/solis.jpg",
    stat: { value: "+72%", label: "Community applications for Solis" },
  },
  {
    slug: "fashion-retail",
    number: "06",
    title: "Fashion & retail",
    description:
      "For brands with something real to sell. We create commerce that respects the product, the customer and the planet.",
    capabilities: ["Brand identity", "E-commerce", "Product content", "Performance"],
    projectSlug: "forma",
    image: "/images/work/forma.jpg",
    stat: { value: "+29%", label: "Conversion for Forma" },
  },
  {
    slug: "health-wellbeing",
    number: "07",
    title: "Health & wellbeing",
    description:
      "Care is a design problem. We build clear, accessible and humane experiences for people at their most vulnerable.",
    capabilities: ["Product design", "Accessibility", "Brand systems", "Research"],
    projectSlug: "cadence",
    image: "/images/work/cadence.jpg",
    stat: { value: "48%", label: "Fewer missed check-ins at Cadence" },
  },
  {
    slug: "culture-education",
    number: "08",
    title: "Culture & education",
    description:
      "Organisations that hold public trust and curiosity. We help them feel contemporary without losing their soul.",
    capabilities: ["Identity", "Digital experience", "Motion", "Audience strategy"],
    projectSlug: "orbit",
    image: "/images/work/orbit.jpg",
    stat: { value: "+35%", label: "Online ticket sales for Orbit" },
  },
];

export const getIndustry = (slug: string) =>
  industries.find((industry) => industry.slug === slug);
