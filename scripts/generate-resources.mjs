import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const outDir = new URL("../public/resources/", import.meta.url);
await mkdir(outDir, { recursive: true });

const A4 = [595.28, 841.89];
const colors = {
  ink: rgb(21 / 255, 21 / 255, 21 / 255),
  paper: rgb(243 / 255, 242 / 255, 239 / 255),
  white: rgb(1, 1, 1),
  blue: rgb(56 / 255, 87 / 255, 1),
  muted: rgb(93 / 255, 93 / 255, 87 / 255),
  line: rgb(0.82, 0.82, 0.8),
};

const resources = [
  {
    slug: "brand-clarity-workbook",
    title: "The brand clarity workbook",
    category: "Brand",
    intro:
      "A brand gets clearer when a team is willing to look at the same evidence and say the same true thing out loud. This workbook is a structure for that conversation.",
    principles: [
      ["Start with tension", "The useful question is rarely 'who are we?' It is 'what do we believe that makes us choose differently?'"],
      ["Choose a side", "A position that offends nobody is not a position. Clarity means accepting what you are not."],
      ["Use plain words", "If the strategy cannot be repeated by a busy colleague, it is not finished."],
    ],
    prompts: [
      "What are we trying to change in the next 12 months?",
      "Who needs to believe something different?",
      "What do we know that our competitors do not?",
      "What are we unwilling to be?",
      "What sentence should people remember?",
    ],
  },
  {
    slug: "website-launch-checklist",
    title: "The website launch checklist",
    category: "Digital",
    intro:
      "Launch day is not the moment to discover the redirects. This checklist gathers the practical details that make a site go live cleanly and stay healthy afterwards.",
    principles: [
      ["Real content, real device", "Test with the longest title, the largest image and the oldest phone you support."],
      ["One owner", "Every launch needs a person who can say yes, no and 'not yet'."],
      ["Plan the week after", "The first seven days will teach you more than the last seven weeks."],
    ],
    prompts: [
      "All redirects mapped and tested",
      "Metadata and OG images checked",
      "Analytics and consent verified",
      "Keyboard and contrast smoke test passed",
      "Backup, rollback and launch owner confirmed",
    ],
  },
  {
    slug: "design-system-field-guide",
    title: "Design system field guide",
    category: "Design",
    intro:
      "A design system is a set of shared decisions, not a component museum. This guide helps you decide what should be fixed, what should flex and who cares for it after launch.",
    principles: [
      ["Principles before parts", "Name the qualities the system should protect. Components come later."],
      ["Document the why", "Examples of good and bad are more useful than a rule without context."],
      ["Governance is design", "Someone must be allowed to say no, and responsible enough to say yes."],
    ],
    prompts: [
      "What are the three invariants of our product?",
      "Which components are truly shared?",
      "Where is variation useful?",
      "Who owns the system in six months?",
      "How will we know it is working?",
    ],
  },
  {
    slug: "narrative-pitch-template",
    title: "The narrative pitch template",
    category: "Strategy",
    intro:
      "A pitch is not a list of everything you can do. It is a short, credible argument that changes what the audience believes is possible. Use this structure, then make it yours.",
    principles: [
      ["Earn the problem", "Spend more time on the question than on your answer."],
      ["Make the idea visible", "One clear idea, expressed in a way people can picture."],
      ["End with a decision", "Say what you are asking for and what happens next."],
    ],
    prompts: [
      "The audience and the stakes",
      "The problem, in one honest paragraph",
      "The insight that changes the frame",
      "Our idea, and why it fits",
      "Proof, plan and the ask",
    ],
  },
  {
    slug: "accessibility-quick-audit",
    title: "Accessibility quick audit",
    category: "Digital",
    intro:
      "Accessibility is not a final checklist; it is a quality of the decisions made along the way. This first-pass audit helps you find the highest-impact issues quickly.",
    principles: [
      ["Nothing without a keyboard", "If you cannot reach it or understand it without a mouse, it is not done."],
      ["Structure is information", "Headings, labels and landmarks are part of the interface."],
      ["Motion needs consent", "Respect reduced-motion preferences and pause anything that moves on its own."],
    ],
    prompts: [
      "Tab through every page and action",
      "Check colour contrast in both themes",
      "Read the page with headings only",
      "Submit every form with an error",
      "Test at 200% zoom on a small screen",
    ],
  },
  {
    slug: "naming-workshop-kit",
    title: "Naming workshop kit",
    category: "Brand",
    intro:
      "Naming works best when a small group generates widely, judges slowly and decides once. This kit gives you a 90-minute session with a useful shortlist at the end.",
    principles: [
      ["Generate before judging", "The critic in the room can wait. The first twenty names are warm-up."],
      ["Test friction, not taste", "Can people say it, spell it and remember it? That matters more than applause."],
      ["Decide like an adult", "At some point, the shortlist needs a decision and a legal check."],
    ],
    prompts: [
      "Words from the world you live in",
      "Names that describe the change",
      "Names that are deliberately strange",
      "The shortlist, scored for friction",
      "The one you will actually test",
    ],
  },
];

function safe(text) {
  return text
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, "...");
}

function wrap(text, font, size, maxWidth) {
  const words = safe(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function paragraph(page, text, { x, y, size = 10, font, color = colors.muted, maxWidth, leading = 1.6 }) {
  let cursor = y;
  for (const line of wrap(text, font, size, maxWidth)) {
    page.drawText(line, { x, y: cursor, size, font, color });
    cursor -= size * leading;
  }
  return cursor;
}

for (const resource of resources) {
  const doc = await PDFDocument.create();
  doc.setTitle(resource.title);
  doc.setAuthor("Sable Creative Studio");
  doc.setSubject(`${resource.category} resource from Sable`);
  doc.setCreator("Sable Creative Studio");

  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const mono = await doc.embedFont(StandardFonts.Courier);

  // Cover
  const cover = doc.addPage(A4);
  const { width, height } = cover.getSize();
  cover.drawRectangle({ x: 0, y: 0, width, height, color: colors.ink });
  cover.drawCircle({ x: width - 30, y: height - 120, size: 190, color: colors.blue, opacity: 0.9 });
  cover.drawCircle({ x: width - 30, y: height - 120, size: 245, borderColor: rgb(1, 1, 1), borderOpacity: 0.18, borderWidth: 1 });
  cover.drawText("SABLE / RESOURCE", { x: 48, y: height - 64, size: 9, font: bold, color: colors.white, characterSpacing: 1.6 });
  cover.drawText(resource.category.toUpperCase(), { x: 48, y: height - 88, size: 8, font: regular, color: colors.white, opacity: 0.45, characterSpacing: 1.2 });

  let titleY = height - 210;
  for (const line of wrap(resource.title, bold, 38, width - 140)) {
    cover.drawText(line, { x: 48, y: titleY, size: 38, font: bold, color: colors.white });
    titleY -= 42;
  }

  cover.drawText("A practical studio guide", { x: 48, y: titleY - 12, size: 11, font: regular, color: colors.white, opacity: 0.55 });
  cover.drawRectangle({ x: 48, y: 108, width: width - 96, height: 1, color: colors.white, opacity: 0.2 });
  cover.drawText("FREE EDITION", { x: 48, y: 80, size: 8, font: bold, color: colors.white, opacity: 0.7, characterSpacing: 1.4 });
  cover.drawText("sable.studio", { x: width - 128, y: 80, size: 8, font: regular, color: colors.white, opacity: 0.7 });
  cover.drawText("AMSTERDAM / NEW YORK", { x: 48, y: 58, size: 7, font: regular, color: colors.white, opacity: 0.35, characterSpacing: 1 });

  // Page 2 - context
  const page2 = doc.addPage(A4);
  page2.drawRectangle({ x: 0, y: 0, width, height, color: colors.paper });
  page2.drawText("SABLE", { x: 48, y: height - 50, size: 9, font: bold, color: colors.ink, characterSpacing: 1.3 });
  page2.drawText(resource.category.toUpperCase(), { x: width - 110, y: height - 50, size: 8, font: regular, color: colors.muted, characterSpacing: 1 });
  page2.drawRectangle({ x: 48, y: height - 64, width: width - 96, height: 0.7, color: colors.line });
  page2.drawText("A note before you start", { x: 48, y: height - 130, size: 25, font: bold, color: colors.ink });
  const noteEnd = paragraph(page2, resource.intro, { x: 48, y: height - 170, size: 11, font: regular, maxWidth: width - 96, leading: 1.65 });
  paragraph(page2, "You do not need to fill every page. Use what creates a better conversation, skip what does not, and make marks in the margins.", {
    x: 48,
    y: noteEnd - 22,
    size: 9,
    font: regular,
    maxWidth: width - 190,
    leading: 1.55,
  });
  page2.drawRectangle({ x: 48, y: 205, width: width - 96, height: 84, color: colors.white });
  page2.drawRectangle({ x: 48, y: 205, width: 4, height: 84, color: colors.blue });
  paragraph(page2, "A good resource should leave you with a decision, not a pile of notes.", {
    x: 70,
    y: 258,
    size: 13,
    font: bold,
    color: colors.ink,
    maxWidth: width - 160,
    leading: 1.4,
  });
  page2.drawText("Sable Creative Studio", { x: 48, y: 78, size: 8, font: regular, color: colors.muted });
  page2.drawText("02", { x: width - 56, y: 78, size: 8, font: mono, color: colors.muted });

  // Page 3 - framework
  const page3 = doc.addPage(A4);
  page3.drawRectangle({ x: 0, y: 0, width, height, color: colors.white });
  page3.drawText("THE FRAMEWORK", { x: 48, y: height - 58, size: 8, font: bold, color: colors.blue, characterSpacing: 1.4 });
  page3.drawText("Three things to hold onto.", { x: 48, y: height - 108, size: 26, font: bold, color: colors.ink });
  let y3 = height - 176;
  resource.principles.forEach(([heading, body], index) => {
    page3.drawText(`0${index + 1}`, { x: 48, y: y3, size: 9, font: mono, color: colors.blue });
    page3.drawText(heading, { x: 82, y: y3 - 2, size: 15, font: bold, color: colors.ink });
    y3 = paragraph(page3, body, { x: 82, y: y3 - 24, size: 10, font: regular, maxWidth: width - 145, leading: 1.6 });
    page3.drawRectangle({ x: 48, y: y3 - 20, width: width - 96, height: 0.6, color: colors.line });
    y3 -= 62;
  });
  page3.drawText("03", { x: width - 56, y: 48, size: 8, font: mono, color: colors.muted });

  // Page 4 - working page
  const page4 = doc.addPage(A4);
  page4.drawRectangle({ x: 0, y: 0, width, height, color: colors.paper });
  page4.drawText("WORKING PAGE", { x: 48, y: height - 58, size: 8, font: bold, color: colors.blue, characterSpacing: 1.4 });
  page4.drawText("Prompts and checks.", { x: 48, y: height - 108, size: 26, font: bold, color: colors.ink });
  let y4 = height - 170;
  resource.prompts.forEach((prompt, index) => {
    page4.drawRectangle({ x: 48, y: y4 - 3, width: 10, height: 10, borderColor: colors.muted, borderWidth: 0.8 });
    page4.drawText(prompt, { x: 72, y: y4, size: 10, font: regular, color: colors.ink, maxWidth: width - 150 });
    page4.drawRectangle({ x: 72, y: y4 - 34, width: width - 120, height: 0.5, color: colors.line });
    y4 -= 70;
    if (index === 2) {
      page4.drawRectangle({ x: 48, y: y4 + 26, width: width - 96, height: 1, color: colors.line });
    }
  });
  page4.drawText("Make a copy. Write on it. Bring it to the room.", {
    x: 48,
    y: 118,
    size: 9,
    font: bold,
    color: colors.muted,
  });
  page4.drawText("04", { x: width - 56, y: 48, size: 8, font: mono, color: colors.muted });

  // Page 5 - notes / credits
  const page5 = doc.addPage(A4);
  page5.drawRectangle({ x: 0, y: 0, width, height, color: colors.ink });
  page5.drawCircle({ x: width - 30, y: 90, size: 140, color: colors.blue, opacity: 0.9 });
  page5.drawText("KEEP GOING", { x: 48, y: height - 64, size: 8, font: bold, color: colors.white, opacity: 0.6, characterSpacing: 1.4 });
  page5.drawText("Notes, questions,\nnext moves.", { x: 48, y: height - 140, size: 30, font: bold, color: colors.white, lineHeight: 34 });
  for (let i = 0; i < 6; i += 1) {
    page5.drawRectangle({ x: 48, y: height - 250 - i * 44, width: width - 96, height: 0.5, color: colors.white, opacity: 0.15 });
  }
  page5.drawText("If you use this, tell us what changed.", { x: 48, y: 140, size: 10, font: regular, color: colors.white, opacity: 0.65 });
  page5.drawText("hello@sable.studio  /  sable.studio", { x: 48, y: 116, size: 9, font: bold, color: colors.white, opacity: 0.85 });
  page5.drawText("Use freely. Adapt thoughtfully. Do not resell.", { x: 48, y: 92, size: 7, font: regular, color: colors.white, opacity: 0.35 });
  page5.drawText("05", { x: width - 56, y: 48, size: 8, font: mono, color: colors.white, opacity: 0.5 });

  const bytes = await doc.save();
  await writeFile(new URL(`${resource.slug}.pdf`, outDir), bytes);
  console.log(`✓ ${resource.slug}.pdf (${Math.round(bytes.length / 1024)} KB)`);
}
