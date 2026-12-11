export const services = [
  {
    number: "01",
    title: "Technical discovery & architecture",
    short: "Make the right technical decision before committing to a build.",
    examples: ["Requirements and workflow mapping", "Application and integration audits", "Architecture options and a prioritized implementation plan"],
    deliverable: "A clear scope, risks, recommended approach and next steps."
  },
  {
    number: "02",
    title: "Full-stack product development",
    short: "Turn product requirements into usable, maintainable software.",
    examples: ["Customer, vendor and staff portals", "React / TypeScript interfaces and Python or Node APIs", "Authentication, payments and multi-tenant workflows"],
    deliverable: "A scoped implementation with tests and deployment handoff."
  },
  {
    number: "03",
    title: "Systems integration & automation",
    short: "Reduce manual work and connect the systems you already use.",
    examples: ["API, payment, email and third-party integrations", "Internal tools, reporting and operational dashboards", "AI-assisted workflows and agent-enabled prototypes"],
    deliverable: "A defined workflow, integrated solution and operating documentation."
  },
  {
    number: "04",
    title: "Modernization & production support",
    short: "Improve an existing product without starting over.",
    examples: ["Codebase consolidation and incremental migrations", "Regression testing, deployment and CI/CD improvements", "Production troubleshooting and technical backlog support"],
    deliverable: "A practical improvement plan and delivered fixes or enhancements."
  }
] as const;

export const caseStudies = [
  {
    id: "cookshare",
    name: "CookShare",
    sector: "Marketplace · Food distribution",
    title: "Connecting marketplace operations from discovery to checkout.",
    role: "Product management & full-stack engineering",
    challenge: "A scheduled food marketplace needs coordinated customer, vendor and distributor experiences, with reliable ordering and payments.",
    contribution: [
      "Led development of a customer marketplace for scheduled food drops.",
      "Launched a multi-tenant vendor portal for managing and uploading menus.",
      "Conducted customer interviews, deployed releases and handled customer support and post-release fixes."
    ],
    outcome: "A customer-facing marketplace and vendor portal, supported by ongoing releases and post-release improvements.",
    tags: ["React", "Python", "Payments", "Product delivery"]
  },
  {
    id: "ienroll",
    name: "iEnroll",
    sector: "Education · Business operations",
    title: "Making enrollment and school administration easier to operate.",
    role: "Product management & full-stack engineering",
    challenge: "Education teams need reliable enrollment, administration and reporting workflows that work for non-technical staff.",
    contribution: [
      "Modernized enrollment, administrative and customer-facing workflows.",
      "Implemented automated email templates and editing for non-technical staff.",
      "Created internal database tools for reading and updating records; worked across reporting, UX and on-call fixes."
    ],
    outcome: "Improved administrative workflows, communications tooling and access to operational records.",
    tags: ["React", "Django", "Workflow design", "Reporting"]
  },
  {
    id: "ekrixi",
    name: "Ekrixi AI",
    sector: "Independent project · AI systems",
    title: "Building an AI-native knowledge graph workspace.",
    role: "Product design & engineering",
    challenge: "Worldbuilding requires structured information, context-aware navigation and an interface that supports exploration.",
    contribution: [
      "Designed a knowledge graph with ten node categories and seven relationship types.",
      "Built a 13-tool TypeScript MCP server and context-ranking workflow.",
      "Deployed the prototype with Gemini, Firebase and Google Cloud Run."
    ],
    outcome: "Built a working AI-powered product prototype demonstrating practical integration and system design.",
    tags: ["MCP", "Gemini", "TypeScript", "Knowledge graphs"]
  }
] as const;

export const engagements = [
  { title: "Discovery sprint", timing: "A focused engagement", description: "For teams deciding what to build, what to fix, or how to connect existing systems. Leave with a scoped technical plan." },
  { title: "Implementation project", timing: "Milestone-based", description: "For a defined feature, integration or workflow. Agree on deliverables and acceptance criteria before implementation." },
  { title: "Ongoing technical support", timing: "Recurring collaboration", description: "For teams needing reliable additional engineering capacity, prioritization and incremental improvement." }
] as const;

export const approach = [
  { title: "Understand", description: "Map the problem, business workflow, constraints and stakeholders." },
  { title: "Define", description: "Agree on scope, technical approach, acceptance criteria and priorities." },
  { title: "Implement", description: "Build incrementally with visible progress, testing and review." },
  { title: "Deliver", description: "Deploy or hand off, document decisions and identify next improvements." }
] as const;
