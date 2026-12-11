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
    url: "https://cookshare.us",
    domain: "cookshare.us",
    sector: "Marketplace · Food distribution",
    title: "A scheduled food marketplace, from kitchen to pickup.",
    role: "Product management & full-stack engineering",
    challenge: "Independent food businesses need a way to sell ahead of scheduled distribution days. Customers need to discover dishes, choose a pickup location and place an order; operators need to know what to prepare and where each order goes.",
    ecosystem: "The shared business object is the food drop: a scheduled distribution event that connects available dishes, order quantities, customer checkout and pickup locations.",
    workflow: [
      { title: "Publish", detail: "Vendors set up dishes, prices, quantities and scheduled drops." },
      { title: "Order", detail: "Customers browse available menus and choose their pickup details at checkout." },
      { title: "Fulfill", detail: "Distributors review customer orders, items and pickup locations for each drop." }
    ],
    portals: [
      { id: "cookshare-vendor", audience: "Food businesses", title: "Vendor workspace", description: "Manage dish catalogs, pricing and product status; schedule availability for food drops and review incoming orders.", caption: "Product catalog · Local demo data" },
      { id: "cookshare-marketplace", audience: "Customers", title: "Customer marketplace", description: "Browse food, discover kitchens, select a scheduled drop and pickup location, and place orders.", caption: "Marketplace browsing · Local demo data" },
      { id: "cookshare-distributor", audience: "Distribution operators", title: "Distributor portal", description: "See customer orders grouped by delivery date and pickup location, with item quantities and fulfillment details.", caption: "Order manifest · Earlier interface, local demo data" }
    ],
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
    url: "https://beebest.ienroll.co",
    domain: "beebest.ienroll.co",
    sector: "Education · Business operations",
    title: "Connecting the entire school enrollment lifecycle.",
    role: "Product management & full-stack engineering",
    challenge: "After-school and enrichment programs need more than a registration form. Families must find eligible programs, maintain student details and manage enrollment, while staff track daily attendance and administrators oversee orders and records.",
    ecosystem: "Programs, student and household records, enrollment selections and operational rosters connect what families purchase with the work school teams perform each day.",
    workflow: [
      { title: "Enroll", detail: "Families select a program, grade or schedule option and register their students." },
      { title: "Operate", detail: "Staff use enrollment and student information to manage attendance, absences and pickups." },
      { title: "Oversee", detail: "Administrators review registrations, sales orders, accounts, communications and operational reporting." }
    ],
    portals: [
      { id: "ienroll-programs", audience: "Parents & guardians", title: "Family / enrollment portal", description: "Browse programs and registration options, manage student and family profiles, current registrations, absences and pickups.", caption: "Program listings · Local demo data" },
      { id: "ienroll-staff", audience: "Teachers, drivers & front desk", title: "Staff operations portal", description: "Track class attendance, work checks, absences, driver check-ins and student pickup workflows.", caption: "Driver check-in · Earlier demo capture" },
      { id: "ienroll-admin", audience: "School administrators", title: "Administration portal", description: "Review user and student records, sales orders, change requests, reports, email templates and staff operations from one workspace.", caption: "Staff operations · Earlier demo capture" }
    ],
    contribution: [
      "Modernized enrollment, administrative and customer-facing workflows.",
      "Implemented automated email templates and editing for non-technical staff.",
      "Created internal database tools for reading and updating records; worked across reporting, UX and on-call fixes."
    ],
    outcome: "Improved administrative workflows, communications tooling and access to operational records.",
    tags: ["React", "Django", "Workflow design", "Reporting"]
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
