export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDocument = {
  slug: "privacy" | "terms" | "cookies";
  title: string;
  description: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
};

export const legalDocuments: LegalDocument[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    description: "How Sable collects, uses and protects personal information.",
    updated: "1 November 2026",
    intro: [
      "This policy explains how Sable Creative Studio B.V. and its affiliates handle personal information when you visit our website, contact us or work with us.",
      "We keep it short where we can and specific where it matters. If anything is unclear, write to privacy@sable.studio.",
    ],
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          "Sable Creative Studio B.V. is registered in the Netherlands at Herengracht 420, 1017 BZ Amsterdam. We are the controller of personal data collected through this website and the processor of certain data shared with us by clients under contract.",
        ],
      },
      {
        title: "Information we collect",
        paragraphs: ["We collect information in three main ways:"],
        list: [
          "Information you give us: your name, email address, company, role, project details, job application or newsletter preferences.",
          "Information collected automatically: IP address, browser type, device information, pages viewed and referral source, subject to your cookie choices.",
          "Information from clients or partners: business contact details and project materials shared in the course of an engagement.",
        ],
      },
      {
        title: "Why we use it",
        list: [
          "To respond to enquiries and provide our services.",
          "To manage client relationships, contracts and billing.",
          "To assess job applications and manage recruitment.",
          "To send newsletters you have asked for.",
          "To understand how the website is used and improve it, where you have consented to analytics.",
          "To meet legal, tax and security obligations.",
        ],
      },
      {
        title: "Legal bases",
        paragraphs: [
          "Where European data protection law applies, we rely on one or more of: your consent; the performance of a contract; compliance with a legal obligation; or our legitimate interests in running and improving a creative studio, provided those interests are not overridden by your rights.",
        ],
      },
      {
        title: "Cookies and analytics",
        paragraphs: [
          "Essential cookies are used to make the site work and remember your theme and cookie choices. Optional analytics are only set with your consent. You can change your choice at any time through the cookie settings on our cookie policy page.",
        ],
      },
      {
        title: "Sharing information",
        paragraphs: [
          "We do not sell personal information. We may share it with service providers that help us operate (for example hosting, email and project management), professional advisers, and public authorities where legally required. Providers are bound by contracts to protect the information they process.",
        ],
      },
      {
        title: "International transfers",
        paragraphs: [
          "Some providers may process data outside the European Economic Area. Where required, we use appropriate safeguards such as European Commission Standard Contractual Clauses and assess the protections available.",
        ],
      },
      {
        title: "How long we keep it",
        paragraphs: [
          "We keep contact enquiries for up to 24 months unless a project relationship begins. Client records are kept for the period required by contract and tax law. Job applications are kept for 12 months unless you ask us to keep them longer. Newsletter data is kept until you unsubscribe.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Depending on where you live, you may have the right to access, correct, delete, restrict or object to processing, to data portability, and to withdraw consent. To exercise a right, email privacy@sable.studio. You can also complain to your local data protection authority, in the Netherlands the Autoriteit Persoonsgegevens.",
        ],
      },
      {
        title: "Security",
        paragraphs: [
          "We use access controls, encryption in transit, secure providers and internal procedures appropriate to the size and nature of our studio. No system is perfectly secure, but we take the protection of your information seriously.",
        ],
      },
      {
        title: "Children",
        paragraphs: [
          "Our website and services are intended for organisations and adults. We do not knowingly collect personal information from children under 16.",
        ],
      },
      {
        title: "Changes and contact",
        paragraphs: [
          "We may update this policy when our practices change. The date above shows the latest version. Questions or requests: privacy@sable.studio, or write to us at Herengracht 420, 1017 BZ Amsterdam, The Netherlands.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & conditions",
    description: "The terms that apply to use of the Sable website and our services.",
    updated: "1 November 2026",
    intro: [
      "These terms apply to your use of this website. Professional services are governed by the written proposal or master agreement signed with Sable Creative Studio B.V.",
      "If there is a conflict between these terms and a signed agreement, the signed agreement wins.",
    ],
    sections: [
      {
        title: "Using this website",
        paragraphs: [
          "You may browse, read and share links to this website. You may not scrape it at scale, attempt to disrupt it, bypass security, or use its content for commercial purposes without written permission.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "The Sable name, visual identity, text, images and code on this site are owned by Sable or its licensors and protected by intellectual property law. Case study content is shown for reference and does not transfer any rights.",
        ],
      },
      {
        title: "Proposals and services",
        paragraphs: [
          "Information on this site, including pricing starting points, is an invitation to discuss, not a binding offer. A proposal is valid for the period stated and becomes binding when both parties sign or confirm in writing.",
        ],
      },
      {
        title: "Client responsibilities",
        list: [
          "Provide accurate briefs, timely feedback and necessary access.",
          "Ensure you have rights to materials you share with us.",
          "Nominate a decision-maker for approvals.",
          "Use the delivered work lawfully and maintain third-party licences.",
        ],
      },
      {
        title: "Fees and payment",
        paragraphs: [
          "Projects are invoiced according to the signed agreement, usually with an initial deposit. Invoices are payable within 14 days unless agreed otherwise. Late payment may pause work and incur statutory interest. All fees are exclusive of VAT and other applicable taxes.",
        ],
      },
      {
        title: "Changes and additional work",
        paragraphs: [
          "Scope changes are agreed in writing. We may adjust timeline and fees where the brief, stakeholders or dependencies change materially. We will always explain the impact before proceeding.",
        ],
      },
      {
        title: "Deliverables and ownership",
        paragraphs: [
          "On full payment, clients receive ownership of bespoke final deliverables as described in the agreement. We retain ownership of our pre-existing tools, methods and rejected concepts. We may display the work publicly unless confidentiality is agreed. Third-party assets remain subject to their own licences.",
        ],
      },
      {
        title: "Confidentiality",
        paragraphs: [
          "Each party will protect confidential information received from the other and use it only for the engagement. Exceptions include information already public, independently developed, or required to be disclosed by law.",
        ],
      },
      {
        title: "Warranties and liability",
        paragraphs: [
          "We provide our services with reasonable skill and care. The website is provided as-is and we do not guarantee uninterrupted availability. To the extent permitted by law, neither party is liable for indirect or consequential loss, and our total liability is limited to the fees paid for the services giving rise to the claim. Nothing excludes liability that cannot lawfully be excluded.",
        ],
      },
      {
        title: "Suspension and termination",
        paragraphs: [
          "Either party may terminate for material breach not remedied within 14 days of notice, or as set out in the signed agreement. Fees for work completed and commitments made are payable on termination. Clauses that by nature should survive termination will do so.",
        ],
      },
      {
        title: "Third-party links",
        paragraphs: [
          "This website may link to other sites. We are not responsible for their content, availability or privacy practices.",
        ],
      },
      {
        title: "Governing law",
        paragraphs: [
          "These website terms are governed by the laws of the Netherlands, and the courts of Amsterdam have jurisdiction, without prejudice to mandatory consumer protections. Questions: hello@sable.studio.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie policy",
    description: "What cookies we use, why, and how you can control them.",
    updated: "1 November 2026",
    intro: [
      "Cookies are small files stored on your device that help a website work or remember choices. We keep our use minimal.",
      "You can accept or decline optional cookies when you first visit, and change your choice below at any time.",
    ],
    sections: [
      {
        title: "Categories we use",
        list: [
          "Essential: required for the site to function, security and basic preferences such as theme choice. These cannot be switched off through our banner.",
          "Analytics (optional): aggregate information about pages viewed and performance, used only with consent.",
          "Marketing: we do not currently run advertising or marketing cookies.",
        ],
      },
      {
        title: "How your choice works",
        paragraphs: [
          "Your consent choice is stored locally in your browser. It is not sent to us as personal data. If you clear your browser storage, you will be asked again.",
        ],
      },
      {
        title: "Managing cookies",
        paragraphs: [
          "You can also block or delete cookies in your browser settings. Blocking essential storage may affect theme preferences and the cookie banner. For more information, see the help pages of your browser.",
        ],
      },
      {
        title: "Third-party services",
        paragraphs: [
          "This site may load fonts or media from our own infrastructure and may link to third-party platforms. Those platforms have their own cookie policies once you visit them.",
        ],
      },
      {
        title: "Changes",
        paragraphs: [
          "If we introduce a new category of cookie, we will update this page and ask for consent where required. Last review: 1 November 2026.",
        ],
      },
    ],
  },
];

export const cookieTable = [
  { name: "sable-theme", purpose: "Remembers light or dark appearance", duration: "12 months", type: "Essential" },
  { name: "sable-cookie-consent", purpose: "Stores your cookie choice", duration: "12 months", type: "Essential" },
  { name: "sable-analytics", purpose: "Anonymous aggregate page performance", duration: "6 months", type: "Analytics" },
];

export const getLegalDocument = (slug: LegalDocument["slug"]) =>
  legalDocuments.find((document) => document.slug === slug);
