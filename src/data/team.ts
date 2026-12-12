export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  location: string;
  image: string;
  bio: string;
  expertise: string[];
  leadership: boolean;
};

export const team: TeamMember[] = [
  {
    slug: "amara-okafor",
    name: "Amara Okafor",
    role: "Founder & Creative Director",
    location: "Islamabad",
    image: "/images/team/amara.jpg",
    bio: "Amara founded Sable in 2012 after a decade across independent studios in Karachi, Lahore and Islamabad. She leads creative direction and still reads every strategy deck.",
    expertise: ["Creative direction", "Brand strategy", "Editorial design"],
    leadership: true,
  },
  {
    slug: "jonas-berg",
    name: "Jonas Berg",
    role: "Partner, Strategy",
    location: "Islamabad",
    image: "/images/team/jonas.jpg",
    bio: "Jonas turns complicated business questions into a clear point of view. He has worked with founders, cultural institutions and the occasional complicated board.",
    expertise: ["Positioning", "Research", "Narrative"],
    leadership: true,
  },
  {
    slug: "ines-duarte",
    name: "Inês Duarte",
    role: "Design Director",
    location: "Islamabad",
    image: "/images/team/ines.jpg",
    bio: "Inês leads visual identity and art direction. She is particular about type, generous with ideas and believes a good system should feel inevitable.",
    expertise: ["Visual identity", "Typography", "Art direction"],
    leadership: true,
  },
  {
    slug: "theo-laurent",
    name: "Theo Laurent",
    role: "Technology Director",
    location: "Islamabad",
    image: "/images/team/theo.jpg",
    bio: "Theo leads the studio's digital craft: front-end architecture, interaction and the unglamorous performance work that makes good experiences feel effortless.",
    expertise: ["Front-end", "Creative development", "Accessibility"],
    leadership: true,
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Strategy Lead",
    location: "Islamabad",
    image: "/images/team/priya.jpg",
    bio: "Priya works at the intersection of research and language. She is happiest in a room full of messy evidence, looking for the sentence that holds it together.",
    expertise: ["Brand strategy", "Workshops", "Verbal identity"],
    leadership: false,
  },
  {
    slug: "marcus-hale",
    name: "Marcus Hale",
    role: "Senior Product Designer",
    location: "Islamabad",
    image: "/images/team/marcus.jpg",
    bio: "Marcus designs digital products with a bias towards usefulness. He prototypes early, tests often and has strong opinions about empty states.",
    expertise: ["Product design", "Prototyping", "Research"],
    leadership: false,
  },
  {
    slug: "sofia-lind",
    name: "Sofia Lind",
    role: "Brand Designer",
    location: "Islamabad",
    image: "/images/team/sofia.jpg",
    bio: "Sofia brings identities to life across print, screen and space. She has an eye for the small move that makes a whole system click.",
    expertise: ["Identity", "Editorial", "Packaging"],
    leadership: false,
  },
  {
    slug: "elliot-chen",
    name: "Elliot Chen",
    role: "Motion Designer",
    location: "Remote",
    image: "/images/team/elliot.jpg",
    bio: "Elliot makes brands move with intention. His work spans idents, product transitions and the occasional very satisfying loading state.",
    expertise: ["Motion", "3D", "Content systems"],
    leadership: false,
  },
];

export const getTeamMember = (slug: string) =>
  team.find((member) => member.slug === slug);
