// Copy for the consulting landing page (redesign v5, Dec 2026).
// Anything still waiting on a client number, name or Bryson's confirmation is
// left out of the live page on purpose. See `pendingContent` at the bottom.

/** Set to false to hide the priced packages section without touching the layout. */
export const showPricing = true;

export const hero = {
  kicker: "Independent technical consultant · SF Bay Area and remote",
  headline: "Turn spreadsheet-and-email operations into software your team",
  headlineAccent: "actually uses.",
  lead: "I’m Bryson Benjamin. I’m the primary engineer behind two live platforms: iEnroll, which runs enrollment, attendance and pickups for after-school programs, and CookShare, a marketplace that takes food businesses from menu to pickup. I help small teams scope, build and fix systems like these.",
  primaryCta: "Book a 20-minute intro call",
  secondaryCta: "See the work",
  facts: "2 live platforms · 6 portals in production · 1 set of records behind each"
} as const;

type ScreenRow = { label: string; value?: string; badge?: { text: string; tone: "new" | "ok" | "muted" }; check?: boolean; highlight?: boolean };

export type ThreadStop = {
  screen: string;
  tone: "fjord" | "persimmon" | "moss";
  rows: readonly ScreenRow[];
  caption: string;
  shortCaption: string;
};

// A made-up sample student, labelled as illustrative on the page.
export const heroThread: readonly ThreadStop[] = [
  {
    screen: "Family portal · register",
    tone: "fjord",
    rows: [
      { label: "Register Maya R.", highlight: true },
      { label: "Program", value: "After-school, Gr 3" },
      { label: "Days", value: "Mon–Thu" },
      { label: "Pickup", value: "Bus, 3:15" }
    ],
    caption: "A parent registers Maya once, in the family portal: program, days and pickup choice.",
    shortCaption: "Registered once: program, days, pickup."
  },
  {
    screen: "Admin portal · sales order",
    tone: "persimmon",
    rows: [
      { label: "Maya R.", badge: { text: "New", tone: "new" }, highlight: true },
      { label: "Program", value: "After-school, Gr 3" },
      { label: "Status", badge: { text: "Paid", tone: "ok" } }
    ],
    caption: "The registration becomes a sales order the office can review, with no retyping.",
    shortCaption: "Becomes an order the office reviews. No retyping."
  },
  {
    screen: "Teacher roster · Room 4 · Mon",
    tone: "moss",
    rows: [
      { label: "Jonah K.", check: true },
      { label: "Maya R.", check: true, highlight: true },
      { label: "Lena P.", value: "–" }
    ],
    caption: "Maya appears on Monday’s class roster, so attendance is a tap, not a spreadsheet.",
    shortCaption: "On Monday’s roster. Attendance is a tap."
  },
  {
    screen: "Driver check-in · Bus · 3:15",
    tone: "moss",
    rows: [
      { label: "Maya R.", badge: { text: "Picked up", tone: "ok" }, highlight: true },
      { label: "Jonah K.", badge: { text: "Waiting", tone: "muted" } }
    ],
    caption: "The driver sees who to collect, because pickup was chosen at registration.",
    shortCaption: "The driver knows to collect her."
  },
  {
    screen: "Office · student record",
    tone: "persimmon",
    rows: [
      { label: "Maya R.", highlight: true },
      { label: "Attendance", value: "4 of 4" },
      { label: "Pickups", value: "4 logged" },
      { label: "Emails", value: "Welcome sent" }
    ],
    caption: "The office sees one record that the whole week wrote to. That is the system.",
    shortCaption: "One record the whole week wrote to."
  }
];

export const proofPoints = [
  { title: "Live in production", body: "iEnroll and CookShare serve real families, schools and food vendors today.", source: "Check: ienroll.co · cookshare.us" },
  { title: "Business analysis first", body: "Costed Odoo, NetSuite and Dynamics and mapped data flows for a pharmaceutical manufacturer before any code.", source: "Source: ERP evaluation, 2024" },
  { title: "Tested like fintech", body: "Wrote test plans and regression suites for a lending platform’s API and loan flows.", source: "Source: fintech QA, 2022–23" }
] as const;

export const audiences = [
  { icon: "school", title: "Education and enrichment programs", body: "Enrollment, attendance, pickups and family communication.", proof: "Proof: iEnroll" },
  { icon: "food", title: "Food businesses and local marketplaces", body: "Ordering, scheduling, vendor menus and payouts.", proof: "Proof: CookShare" },
  { icon: "code", title: "Small software teams and agencies", body: "Extra engineering capacity on React, TypeScript, Python and Django.", proof: "Proof: primary engineer on both platforms" }
] as const;

export const beforeAfter = {
  title: "I design the system first, then build the screens on top of it.",
  intro: "Example: enrollment at an after-school program, before and after iEnroll. Data is entered once and every team reads the same record.",
  beforeLabel: "Typical before · 5 tools, 4 hand-offs",
  afterLabel: "After · the registration above, entered once and read by every team",
  before: [
    { tool: "Paper or online form", detail: "family signs up", pain: "Re-typed by hand" },
    { tool: "Spreadsheet roster", detail: "front desk copies it in", pain: "Out of date by Friday" },
    { tool: "Email thread", detail: "staff ask who’s coming", pain: "Buried in an inbox" },
    { tool: "Billing tool", detail: "amounts typed again", pain: "Double entry, typos" },
    { tool: "Owner’s question", detail: "“How many enrolled?”", pain: "A day to answer" }
  ],
  after: [
    { stop: "Family portal", detail: "registers once" },
    { stop: "Admin portal", detail: "order, no retyping" },
    { stop: "Teacher roster", detail: "attendance is a tap" },
    { stop: "Driver check-in", detail: "knows who to collect" },
    { stop: "Office record", detail: "one record, whole week" }
  ]
} as const;

export const work = {
  title: "Two live platforms I’ve been the primary engineer on.",
  intro: "Each one connects what customers buy to the work staff do every day. Screenshots use demo data."
} as const;

export const ienroll = {
  sector: "Education · Business operations",
  name: "iEnroll",
  tagline: "Enrollment, attendance and pickups in one system.",
  url: "https://ienroll.co",
  domain: "ienroll.co",
  summary: "After-school programs ran registration, rosters and family emails across forms, spreadsheets and inboxes. I built three portals on one shared set of student and household records. The registration you followed at the top of this page runs on iEnroll.",
  steps: [
    { title: "Enroll", detail: "Families browse programs, register students, report absences and pickups." },
    { title: "Operate", detail: "Staff take attendance, run work checks and driver check-ins." },
    { title: "Oversee", detail: "Admins review orders and records, and edit email templates without a developer." }
  ],
  // Client numbers (students, programs, hours saved) go here once confirmed.
  results: ["Front-desk staff write and send enrollment emails without a developer."],
  tags: ["React", "Django", "Workflow design", "Reporting"]
} as const;

export const cookshare = {
  sector: "Marketplace · Food distribution",
  name: "CookShare",
  tagline: "From kitchen menu to scheduled pickup.",
  url: "https://cookshare.us",
  domain: "cookshare.us",
  summary: "A customer marketplace, a multi-tenant vendor portal and a distributor order view. I ran customer interviews, shipped releases and handled post-release fixes.",
  // Vendor, order and drop counts go here once confirmed.
  results: [] as string[]
};

export type Package = {
  step: number;
  duration: string;
  label: string;
  title: string;
  price: string;
  per?: string;
  deliverable: string;
  preview: "map" | "connect" | "portals" | "support";
  description: string;
  proof: string;
  recommended?: boolean;
};

export const packagesIntro = {
  title: "Four ways to work together, with starting prices.",
  intro: "Every project gets a fixed quote after the intro call, and each package names the work that proves it."
} as const;

export const packages: readonly Package[] = [
  { step: 1, duration: "1–2 weeks", label: "01 · Audit", title: "Systems audit", price: "$1,500", deliverable: "Workflow map + costed plan", preview: "map", description: "Not sure whether to buy, build or fix? I map how work actually flows through your tools and hand you a costed plan.", proof: "ERP evaluation for a pharmaceutical manufacturer.", recommended: true },
  { step: 2, duration: "3–6 weeks", label: "02 · Automate", title: "Workflow automation", price: "$4,500", deliverable: "Connected tools, no re-typing", preview: "connect", description: "Stop re-typing data between forms, spreadsheets, payments and email.", proof: "staff-editable email templates at iEnroll." },
  { step: 3, duration: "6–12 weeks", label: "03 · Build", title: "Custom portals and apps", price: "$12,000", deliverable: "Portals on shared records", preview: "portals", description: "Customer, staff and admin portals on one shared set of records.", proof: "the six portals above." },
  { step: 4, duration: "10 hours a month", label: "04 · Support", title: "Ongoing engineering support", price: "$1,200", per: "/mo", deliverable: "Fixes, features, releases", preview: "support", description: "A part-time engineer for fixes, small features and releases.", proof: "on-call and post-release fixes on both platforms." }
];

export const processIntro = {
  title: "Something you can hold at every step.",
  intro: "Starting prices are above; every project gets a fixed quote after the intro call."
} as const;

export const processSteps = [
  { label: "01 · Understand", title: "A written map of your workflow", body: "I interview the people doing the work and document how it flows today.", preview: "map" },
  { label: "02 · Define", title: "A fixed-scope proposal", body: "Deliverables, price and acceptance criteria agreed before any build.", preview: "proposal" },
  { label: "03 · Implement", title: "A working demo every week", body: "You see progress on real screens, not status reports.", preview: "demo" },
  { label: "04 · Deliver", title: "Deployed and documented", body: "Deployment, handoff notes and documentation your team can run with.", preview: "docs" }
] as const;

export const ownership = {
  eyebrow: "No lock-in",
  title: "You own what I build.",
  points: [
    { icon: "code", strong: "Your code", rest: ", in your own repository." },
    { icon: "data", strong: "Your data", rest: ", in your database and accounts." },
    { icon: "docs", strong: "Documentation", rest: " your next developer can pick up." }
  ]
} as const;

export const about = {
  title: "Business analyst first, engineer second.",
  paragraphs: [
    "I studied economics and data science at NYU, evaluated ERP systems for a pharmaceutical manufacturer, and tested a fintech lending platform before becoming the primary engineer on iEnroll and CookShare. That mix means I start from how your business runs, not from a framework.",
    "I use AI tools to move faster, and I build with them too: Ekrixi AI is a knowledge-graph studio with a 13-tool MCP server that I built."
  ],
  career: ["Economics + Data Science, NYU", "Fintech QA", "ERP evaluation", "iEnroll + CookShare"],
  tools: ["React", "TypeScript", "Python", "Django", "SQL / Postgres", "Stripe", "Cloudflare", "MCP / AI integration"]
} as const;

// Client quotes go here once collected; the section stays hidden while empty.
export const testimonials: readonly { quote: string; name: string; role: string }[] = [];

export const contact = {
  eyebrow: "Get in touch",
  title: "Let’s talk about what’s slowing your team down.",
  body: "On a 20-minute call we’ll cover the workflow you want to fix and whether an audit or a build fits. No commitment.",
  hours: "Mon–Fri, 2:00–4:30 pm PT · via Cal.com"
} as const;

/**
 * Held back from the live page until confirmed (not rendered):
 * - iEnroll results: [N] students across [N] programs; replaced [manual process], saving about [X] hours a week.
 * - CookShare: [N] customer interviews; [N] vendors, [N] orders, [N] drops; "support tickets answered same day";
 *   "Vendor payouts run on Stripe Connect" [verify].
 * - Ekrixi AI "shipped in 13 days" [verify].
 * - Testimonials from the iEnroll owner and CookShare founder ([Name], [Role]).
 * - Headshot for the About panel.
 * - Promises: "Most clients start with an audit", "reply within one business day", "[30] days of fixes".
 */
