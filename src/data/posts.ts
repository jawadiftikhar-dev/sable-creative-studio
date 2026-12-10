export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  author: { name: string; role: string };
  image: string;
  featured: boolean;
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "the-quiet-power-of-a-narrow-brief",
    title: "The quiet power of a narrow brief",
    excerpt:
      "Why sharper constraints often make more memorable work, and how to write a brief that gives a team something to push against.",
    category: "Strategy",
    date: "2026-10-14",
    readingTime: "6 min read",
    author: { name: "Jonas Berg", role: "Partner, Strategy" },
    image: "/images/journal/strategy.jpg",
    featured: true,
    content: [
      {
        type: "paragraph",
        text: "There is a particular kind of brief that arrives with everything in it: a new identity, a website, a campaign, a tone of voice, maybe a name change, and a request to make it all feel premium but approachable, bold but safe, timeless but current. It is not a brief. It is a wish list with a deadline.",
      },
      {
        type: "paragraph",
        text: "The best briefs we receive are not the shortest. They are the most honest. They name a real tension, choose a side, and give the work somewhere to go.",
      },
      { type: "heading", text: "A brief is a decision, not a description" },
      {
        type: "paragraph",
        text: "Most briefs describe the business accurately and the opportunity vaguely. A useful brief does the opposite: it may be loose on the org chart and precise on the change. What must be different six months from now? Who needs to think what? What would make the investment worth it?",
      },
      {
        type: "quote",
        text: "A good brief does not narrow the imagination. It focuses it.",
      },
      {
        type: "paragraph",
        text: "When we worked with Solis, the first brief was about community energy. The second was about a neighbour deciding whether a solar roof on the local school made sense. The second brief produced better work because it contained a person, a moment and a doubt.",
      },
      { type: "heading", text: "Three questions we ask before we start" },
      {
        type: "list",
        items: [
          "What is the one decision this work must make easier?",
          "What do we believe that our competitors do not?",
          "What would we regret leaving unsaid?",
        ],
      },
      {
        type: "paragraph",
        text: "None of these require a deck. They require someone in the room willing to be specific. The result is not a smaller project. It is a project with a centre of gravity.",
      },
      {
        type: "image",
        src: "/images/studio/workshop.jpg",
        alt: "A workshop session around a table",
        caption: "Specificity usually emerges in conversation, not in a template.",
      },
      {
        type: "paragraph",
        text: "So the next time you write a brief, resist the urge to include everything. Include the thing that keeps you up at night. That is usually where the work begins.",
      },
    ],
  },
  {
    slug: "design-systems-that-leave-room-to-breathe",
    title: "Design systems that leave room to breathe",
    excerpt:
      "A system should make the right thing easy without making every page look the same. Notes on flexibility, taste and governance.",
    category: "Design",
    date: "2026-09-02",
    readingTime: "7 min read",
    author: { name: "Inês Duarte", role: "Design Director" },
    image: "/images/journal/design.jpg",
    featured: true,
    content: [
      {
        type: "paragraph",
        text: "There is a moment in a design system project when everything starts to look like a component demo. The spacing is right, the buttons are consistent, and the whole thing feels like a very well-organised waiting room. That is usually a sign that the system has become the point.",
      },
      {
        type: "paragraph",
        text: "A good system is not a style guide with a component library attached. It is a set of decisions that helps people make new decisions well.",
      },
      { type: "heading", text: "Define the invariants, not everything" },
      {
        type: "paragraph",
        text: "The parts that must stay the same are usually fewer than we think: a typographic voice, a spacing rhythm, a colour logic, a way of handling images. Everything else can be a pattern with variation built in. We try to document the why next to the what.",
      },
      {
        type: "quote",
        text: "A system that cannot be surprised will eventually become boring.",
      },
      {
        type: "paragraph",
        text: "For Forma, the commerce system had to support editorial stories, product detail and a checkout without collapsing into one visual tone. We built three distinct page modes that shared a grid, type scale and interaction grammar. The result felt coherent without feeling repetitive.",
      },
      { type: "heading", text: "Taste is part of the specification" },
      {
        type: "list",
        items: [
          "Write examples of good and bad, not just rules.",
          "Show the system in real content, at real length.",
          "Make the default beautiful, then allow deviation.",
          "Review the system in use, not just in the library.",
        ],
      },
      {
        type: "paragraph",
        text: "Governance is the least glamorous part and the most important. Someone has to care after handover. The best systems we have made are the ones where the client's team felt ownership before the final file was delivered.",
      },
    ],
  },
  {
    slug: "what-we-learned-rebuilding-our-own-site",
    title: "What we learned rebuilding our own site",
    excerpt:
      "The cobbler's children finally got shoes. Notes on doing our own work: scope, taste and the trap of infinite options.",
    category: "Studio",
    date: "2026-07-21",
    readingTime: "5 min read",
    author: { name: "Amara Okafor", role: "Founder & Creative Director" },
    image: "/images/studio/workspace.jpg",
    featured: false,
    content: [
      {
        type: "paragraph",
        text: "Our own website took longer than several client projects. Not because it was more complex, but because we could change anything. Infinite options are a creative hazard.",
      },
      {
        type: "paragraph",
        text: "We eventually gave ourselves the same gift we give clients: a brief, a deadline and someone else to argue with. In this case, the someone else was each other, which was less restful but more honest.",
      },
      { type: "heading", text: "We started with the work, not the homepage" },
      {
        type: "paragraph",
        text: "The first version was a beautiful empty gesture. It said who we were without showing what we did. We threw it out and built the project and case study experiences first. The homepage became a way into the work rather than a performance of the studio.",
      },
      {
        type: "quote",
        text: "If the work is good, the site's job is to get out of its way with style.",
      },
      { type: "heading", text: "Constraints we chose" },
      {
        type: "list",
        items: [
          "One typeface family for headlines, one for text.",
          "A warm neutral base with one electric accent.",
          "Every page had to be useful without animation.",
          "If an effect did not clarify something, it was cut.",
        ],
      },
      {
        type: "paragraph",
        text: "The result is not a monument. It is a working studio site, which is a much better thing to be. It will keep changing. That is the point.",
      },
    ],
  },
  {
    slug: "motion-is-a-language-not-a-layer",
    title: "Motion is a language, not a layer",
    excerpt:
      "How to make movement mean something: rhythm, hierarchy and the small transitions people feel but never notice.",
    category: "Craft",
    date: "2026-05-18",
    readingTime: "6 min read",
    author: { name: "Elliot Chen", role: "Motion Designer" },
    image: "/images/journal/craft.jpg",
    featured: false,
    content: [
      {
        type: "paragraph",
        text: "The easiest way to make a digital experience feel expensive is to add motion. The easiest way to make it feel cheap is to add more. The difference is not quantity. It is grammar.",
      },
      { type: "heading", text: "Movement has to have a job" },
      {
        type: "paragraph",
        text: "Every transition can do one of three things: orient, explain or express. Orient: where did this come from? Explain: what changed? Express: how does this brand feel? If a motion does none of these, it is decoration looking for attention.",
      },
      {
        type: "quote",
        text: "The best motion is often the motion people cannot name.",
      },
      {
        type: "paragraph",
        text: "For Orbit, we built an orbiting graphic system that could hold a fact, a photograph or a joke. The motion was not a garnish on the identity; it was the identity. On a museum website, that means the transitions had to be robust, accessible and fast enough to feel like curiosity rather than delay.",
      },
      { type: "heading", text: "A practical checklist" },
      {
        type: "list",
        items: [
          "Design the reduced-motion experience first.",
          "Use one easing family, then vary duration by distance.",
          "Never animate content people are already reading.",
          "Test on a slow phone, not just a fast laptop.",
        ],
      },
      {
        type: "paragraph",
        text: "Motion is a language. Learn its grammar before you write poetry.",
      },
    ],
  },
  {
    slug: "how-to-name-a-company-people-remember",
    title: "How to name a company people remember",
    excerpt:
      "A pragmatic guide to naming: what makes a name work, when to choose the strange option, and how to test without killing the idea.",
    category: "Brand",
    date: "2026-03-11",
    readingTime: "8 min read",
    author: { name: "Priya Raman", role: "Strategy Lead" },
    image: "/images/journal/workshop.jpg",
    featured: false,
    content: [
      {
        type: "paragraph",
        text: "Naming attracts more superstition than any other part of branding. Founders wait for a lightning bolt, agencies present 60 options, everyone gets attached to the one that is already taken. A little structure helps.",
      },
      { type: "heading", text: "A name has three jobs" },
      {
        type: "list",
        items: [
          "Be sayable: one clear pronunciation, no spelling ritual.",
          "Be ownable: enough space in the category to mean something.",
          "Be extensible: able to hold the company you will become.",
        ],
      },
      {
        type: "paragraph",
        text: "Notice that 'describe what we do' is not on the list. Descriptive names can be useful, especially for small businesses, but they often cap the ceiling. The strongest names grow into meaning through use.",
      },
      {
        type: "quote",
        text: "A name is not a summary. It is a handle for a story that has not been told yet.",
      },
      { type: "heading", text: "Test for friction, not taste" },
      {
        type: "paragraph",
        text: "Do not ask people if they like it. Ask them to spell it, say it, remember it and guess what it does. Taste is noisy; friction is visible. Then make a decision like an adult and stop testing.",
      },
      {
        type: "paragraph",
        text: "The best naming process ends with a shortlist, a legal check and a little courage. The name will feel strange for a week. Then it will feel inevitable.",
      },
    ],
  },
  {
    slug: "the-case-for-slower-discovery",
    title: "The case for slower discovery",
    excerpt:
      "Why the first two weeks of a project might be the most valuable, even when nothing looks like it is happening yet.",
    category: "Process",
    date: "2026-01-29",
    readingTime: "5 min read",
    author: { name: "Jonas Berg", role: "Partner, Strategy" },
    image: "/images/studio/collaboration.jpg",
    featured: false,
    content: [
      {
        type: "paragraph",
        text: "There is pressure at the start of every project to show something. A moodboard, a direction, a big idea. Pressure is useful, but the first idea is rarely the best one. It is usually the most familiar one.",
      },
      {
        type: "paragraph",
        text: "Slower discovery is not indecision. It is the deliberate work of understanding before proposing. It looks like conversations, reading, a long walk, a second interview. It produces very little you can put in a slide.",
      },
      { type: "heading", text: "What discovery actually buys you" },
      {
        type: "list",
        items: [
          "A better question, which is worth more than a fast answer.",
          "Language you can borrow from real people.",
          "Permission to discard the obvious direction.",
          "A team that understands why the work matters.",
        ],
      },
      {
        type: "quote",
        text: "Speed is valuable. Velocity in the wrong direction is not.",
      },
      {
        type: "paragraph",
        text: "We still work fast. Discovery is bounded, focused and scheduled. But we protect the part where the project is allowed to be uncertain. The best work tends to emerge right after that.",
      },
    ],
  },
];

export const postCategories = [
  "All",
  ...Array.from(new Set(posts.map((post) => post.category))),
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);
