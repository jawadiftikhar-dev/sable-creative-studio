export type Faq = {
  question: string;
  answer: string;
  category: string;
};

export const faqs: Faq[] = [
  {
    category: "Working together",
    question: "What kind of clients do you work with?",
    answer:
      "We work with ambitious organisations of many sizes, from funded startups to established institutions. The common thread is a willingness to be challenged and a desire for work that is distinctive rather than simply acceptable.",
  },
  {
    category: "Working together",
    question: "Do you work internationally?",
    answer:
      "Yes. We are based in Islamabad, Pakistan, and work across time zones. We have delivered projects across Pakistan, the Gulf, Europe and North America. Most collaboration happens remotely, with focused workshops in person when they add value.",
  },
  {
    category: "Working together",
    question: "How do you start a project?",
    answer:
      "Usually with a 30-minute conversation. We ask about the problem, the context and what success would look like. If it feels like a fit, we send a short point of view and a proposal with scope, team, timeline and investment.",
  },
  {
    category: "Working together",
    question: "Can you work with our internal team?",
    answer:
      "Absolutely. Many of our best projects are hybrid: our senior team working alongside internal strategy, design or engineering. We are clear about roles, decisions and handover from the beginning.",
  },
  {
    category: "Services & process",
    question: "What does a typical project look like?",
    answer:
      "Most projects move through four phases: discovery, definition, design and delivery. The shape changes with the work. A strategy engagement may be six weeks; a full brand and digital build may be four to six months. We share a clear plan before we start.",
  },
  {
    category: "Services & process",
    question: "Do you build websites as well as design them?",
    answer:
      "Yes. Our web team handles front-end development, CMS architecture, accessibility and performance. We build in modern frameworks and provide documentation, training and support for your team after launch.",
  },
  {
    category: "Services & process",
    question: "Will I work with senior people?",
    answer:
      "Yes. The people in the pitch are the people doing the work. A small core team is supported by specialists as needed. We deliberately stay small enough that creative direction is never handed off.",
  },
  {
    category: "Services & process",
    question: "Can you handle naming and copy?",
    answer:
      "Yes. Verbal identity is part of our strategy and identity work: naming, messaging, tone of voice, editorial copy and content systems. We also partner with trusted specialist writers when a project calls for it.",
  },
  {
    category: "Pricing & timelines",
    question: "How much does a project cost?",
    answer:
      "Engagements start around Rs 3,900,000 for a focused sprint. A full brand identity typically sits between Rs 11,000,000 and Rs 26,000,000, depending on scope. Digital product and website work is quoted separately. We publish starting points on our pricing page and give a fixed proposal after discovery.",
  },
  {
    category: "Pricing & timelines",
    question: "How long will my project take?",
    answer:
      "A focused sprint takes two to four weeks. Brand strategy is usually four to eight weeks. Identity projects run six to twelve weeks. Combined brand and digital programs often take three to six months. We will give you a realistic timeline, not the shortest possible one.",
  },
  {
    category: "Pricing & timelines",
    question: "Do you require a deposit?",
    answer:
      "Yes. Projects are typically split into milestone payments, with an initial deposit to reserve the team. Retainers are billed monthly in advance. We can be flexible for organisations with specific procurement requirements.",
  },
  {
    category: "Pricing & timelines",
    question: "What is included in a retainer?",
    answer:
      "Retainers reserve senior creative capacity for ongoing work: design, content, product support, campaign development or a mix. They include a monthly planning session and agreed priority hours. We limit the number of retainers so the quality stays high.",
  },
  {
    category: "Delivery & support",
    question: "What do we receive at the end?",
    answer:
      "Everything you need to use the work: source files, production assets, guidelines, documentation and a handover session. For digital projects we provide a repository, deployment notes and a period of post-launch support.",
  },
  {
    category: "Delivery & support",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Many clients continue with a retainer or a support agreement after launch. We also run brand training, design system workshops and quarterly reviews.",
  },
  {
    category: "Delivery & support",
    question: "Who owns the work?",
    answer:
      "On final payment, you own the deliverables we create for you. We retain the right to show the work in our portfolio unless an NDA says otherwise. Third-party assets such as fonts or photography are licensed to you under their own terms.",
  },
  {
    category: "Delivery & support",
    question: "What if we need changes after launch?",
    answer:
      "Every project includes a defined revision and support period. After that, changes can be handled through a support agreement or a new scope. We do not disappear after launch.",
  },
  {
    category: "Careers",
    question: "Are you hiring?",
    answer:
      "We hire when we meet someone exceptional, not just when there is a seat to fill. Current openings are listed on our careers page. You can also send a speculative application through the same form.",
  },
  {
    category: "Careers",
    question: "Do you offer internships?",
    answer:
      "We have a small, paid studio fellowship each year for early-career designers and strategists. It is advertised on our careers page when applications open. We do not run unpaid internships.",
  },
];

export const faqCategories = [
  "All",
  ...Array.from(new Set(faqs.map((faq) => faq.category))),
];
