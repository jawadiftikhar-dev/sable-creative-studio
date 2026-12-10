export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug: string;
  industry: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Sable gave us the language and the confidence to show up as ourselves. It feels less like a rebrand and more like a sharper version of the firm we already were.",
    name: "Elise van der Meer",
    role: "Managing Partner",
    company: "Aperture Capital",
    projectSlug: "aperture-capital",
    industry: "Financial services",
  },
  {
    quote:
      "They understood the feeling of the place before we could explain it. The brand feels like us on a good day, and the website actually works.",
    name: "Carla Menéndez",
    role: "Founder",
    company: "Marea Hotels",
    projectSlug: "marea",
    industry: "Hospitality",
  },
  {
    quote:
      "The site feels like our work: considered, unhurried and full of light. They asked better questions than any agency we had worked with.",
    name: "Sam Okonkwo",
    role: "Director",
    company: "Northwind",
    projectSlug: "northwind",
    industry: "Architecture",
  },
  {
    quote:
      "Sable found the simplest version of a complicated product. Our customers finally recognised themselves in it.",
    name: "Nadia Rahman",
    role: "Co-founder & CEO",
    company: "Fieldnote",
    projectSlug: "fieldnote",
    industry: "Technology",
  },
  {
    quote:
      "They made something quite technical feel human without dumbing it down. That is a rare balance.",
    name: "Jamie de Vries",
    role: "Communications Director",
    company: "Solis",
    projectSlug: "solis",
    industry: "Energy",
  },
  {
    quote:
      "They understood that our customer does not need to be rushed. The experience feels like the clothes: calm, honest and beautifully made.",
    name: "Lena Fischer",
    role: "Creative Director",
    company: "Forma",
    projectSlug: "forma",
    industry: "Fashion",
  },
  {
    quote:
      "They treated our users with real respect. The product is quieter now, and somehow it does more.",
    name: "Dr Maya Patel",
    role: "Chief Product Officer",
    company: "Cadence Health",
    projectSlug: "cadence",
    industry: "Health",
  },
  {
    quote:
      "They gave us a brand that can be clever, warm and a little strange. It feels exactly like the museum on a good day.",
    name: "Mikkel Sørensen",
    role: "Director",
    company: "Orbit Museum",
    projectSlug: "orbit",
    industry: "Culture",
  },
];
