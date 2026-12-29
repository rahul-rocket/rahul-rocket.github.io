// Project data with detailed information for dynamic pages

import type { Project, ProjectsData } from "./types"

/**
 * Where a project's generated cover lives. The PNG is rendered at build time
 * by app/projects/[slug]/cover.png/route.tsx and exported as a static file, so
 * it is same-origin, cannot 404 on a third-party host, and is a real raster
 * image — which Open Graph and Twitter cards require (they ignore SVG).
 */
export function projectCoverPath(slug: string): string {
  return `/projects/${slug}/cover.png`
}

/** A screenshot in public/images/projects/, stored as 1280x800 WebP. */
function screenshotPath(slug: string, name: string): string {
  return `/images/projects/${slug}/${name}.webp`
}

/**
 * What cards and the detail page show: a real screenshot when there is one,
 * otherwise the generated cover. Share cards keep using `thumbnail`, which is a
 * PNG at Open Graph's size.
 */
export function projectImage(project: Project): string {
  return project.screenshots[0]?.url ?? project.thumbnail
}

/**
 * Every entry here is a real product the author worked on. Product facts come
 * from its public website and published case studies (linked per project);
 * contribution facts come from its repository, and nothing is estimated. Where
 * a case study and the repository disagree, the repository wins. Private repositories carry no `github` link (it would
 * 404 for visitors), and `results` stays empty until there is a measured number
 * to put in it.
 */
export const projectsData: ProjectsData = {
  "ever-gauzy": {
    id: "ever-gauzy",
    title: "Ever Gauzy",
    subtitle: "Open-source business management platform (ERP / CRM / HRM)",
    category: "Open Source",
    status: "Open source · Live",
    role: "Lead Developer",
    client: "Ever Co.",
    year: "2026",
    period: "2020 – 2026",
    featured: true,
    github: "https://github.com/ever-co/ever-gauzy",
    demo: "https://gauzy.co/en",
    links: [
      { label: "Open the app", href: "https://app.gauzy.co" },
      { label: "Documentation", href: "https://docs.gauzy.co" },
      { label: "Case study by Ever Tech", href: "https://ever.tech/projects/ever-gauzy" },
      { label: "Case study by Ackplus", href: "https://www.ackplus.com/case-studies/gauzy-case-study" },
      { label: "My commits", href: "https://github.com/ever-co/ever-gauzy/commits/develop?author=rahul-rocket" },
    ],
    thumbnail: projectCoverPath("ever-gauzy"),
    screenshots: [
      { url: screenshotPath("ever-gauzy", "time-tracking"), caption: "Weekly time tracking dashboard" },
      { url: screenshotPath("ever-gauzy", "team-tasks"), caption: "Tasks across projects and teams" },
      { url: screenshotPath("ever-gauzy", "invoices"), caption: "Recurring invoices" },
      { url: screenshotPath("ever-gauzy", "home"), caption: "The Ever Gauzy website" },
    ],
    summary:
      "An open-source ERP, CRM and HRM platform. Over six years and about 9,000 commits I have worked on organization management, time tracking, the NestJS API, the Angular portal and third-party integrations.",
    overview:
      "Ever Gauzy brings accounting, HR, invoicing, time tracking and project management into one system, so a company can run its daily operations in one place. Its dashboards cover accounting, tracked time, projects and expenses. It runs as web, desktop (Electron) and server apps over a headless API that other products, including Ever Teams, are built on.",
    problemStatement:
      "A platform used as both a product and a headless backend has to run on several databases, isolate many tenants in one deployment, integrate with the tools teams already use, and stay maintainable while dozens of contributors change it every week.",
    solutionApproach: [
      "Built out organization management, the layer that holds a company's teams, employees and settings and that every other module depends on.",
      "Worked on the timer and timesheets end to end: time logs, time slots, screenshots and the reports made from them.",
      "Developed portal and admin-panel screens in Angular alongside the NestJS endpoints behind them.",
      "Wrote and maintained database migrations for PostgreSQL, MySQL and SQLite side by side, so every schema change ships for all three.",
      "Worked on the dual TypeORM / MikroORM data layer that lets the platform run on either ORM.",
      "Built multi-tenant safeguards — tenant guards, tenant-scoped API keys and per-tenant custom SMTP.",
      "Built and maintained integrations: GitHub (Octokit, webhook issue sync), Hubstaff and Upwork time-tracking sync, Zapier webhooks, and Wasabi/S3 file storage.",
      "Added a global email service with template rendering, global API logging middleware, and plugin and integration packages.",
      "Kept the codebase healthy at scale: DeepScan and cspell fixes, dependency upgrades, and Angular/Nx build maintenance.",
    ],
    techStack: {
      frontend: ["Angular", "RxJS", "Nebular / ngx-admin", "Electron"],
      backend: ["NestJS", "TypeScript", "TypeORM", "MikroORM", "Knex", "PostgreSQL", "MySQL", "SQLite"],
      services: ["GitHub API (Octokit)", "Hubstaff", "Upwork", "Zapier", "Wasabi / S3", "SMTP"],
      devops: ["Nx", "Lerna", "Docker", "Kubernetes", "GitHub Actions"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "9,000+" },
        { label: "Share of all commits", value: "≈ 24%" },
        { label: "Pull requests I merged", value: "2,000+" },
        { label: "Years active", value: "2020 – 2026" },
      ],
      highlights: [
        "Time tracking: timer, time logs, screenshots and timesheets (500+ commits in the API module)",
        "Organization management in the API and the Angular portal",
        "Multi-database migrations (PostgreSQL, MySQL, SQLite) for core entities",
        "Tenant guards, tenant API keys and per-tenant custom SMTP",
        "GitHub ↔ Gauzy issue sync via webhooks and Octokit",
        "Hubstaff and Upwork activity and screenshot sync",
        "Zapier webhook subscriptions and Wasabi file storage provider",
        "Global email/template service and API logging middleware",
        "MikroORM support alongside TypeORM",
        "Static-analysis and spelling cleanups across the monorepo (DeepScan, cspell)",
      ],
      source:
        "git log on ever-co/ever-gauzy develop, December 2026, counting commits under the author's names and emails (9,027 of 38,236, merges included in both).",
    },
    features: [
      "Time tracking with desktop timer, screenshots and activity",
      "Dashboards for accounting, time, projects and expenses",
      "Employee, team and project management",
      "CRM, invoicing, estimates and payments",
      "Multi-tenant, multi-organization deployments",
      "Integrations with GitHub, Hubstaff, Upwork and Zapier",
      "Headless APIs used by other Ever products",
    ],
    challenges: [
      {
        challenge: "Every schema change has to work on three databases",
        solution:
          "Database-specific migrations written for PostgreSQL, MySQL and SQLite for each change, rather than relying on ORM sync.",
      },
      {
        challenge: "Many tenants sharing one deployment",
        solution: "Tenant-scoped guards and API keys at the API layer, plus per-tenant configuration such as custom SMTP.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["ever-teams", "ever-demand"],
  },

  rushhour: {
    id: "rushhour",
    title: "RushHour",
    subtitle: "Freight TMS: from order to paid invoice",
    category: "Full Stack",
    status: "Live",
    role: "Full Stack Engineer",
    client: "RushHour",
    year: "2026",
    period: "2023, 2026",
    featured: true,
    demo: "https://rushhourapp.com",
    links: [
      { label: "Company Portal (sign-in)", href: "https://app.rushhourapp.com" },
      { label: "Product tour", href: "https://rushhourapp.com/products" },
      { label: "Case study by Ever Tech", href: "https://ever.tech/projects/rushhour" },
    ],
    thumbnail: projectCoverPath("rushhour"),
    screenshots: [
      { url: screenshotPath("rushhour", "dispatch-board"), caption: "Dispatch board: routes, live map and unassigned stops" },
      { url: screenshotPath("rushhour", "order-editor"), caption: "Order editor with pickups, deliveries and a suggested price" },
      { url: screenshotPath("rushhour", "dashboard"), caption: "Today's dashboard in the Company Portal" },
      { url: screenshotPath("rushhour", "invoice"), caption: "Invoice preview built from an order" },
      { url: screenshotPath("rushhour", "customer-portal"), caption: "Customer Portal, where shippers follow their own orders" },
    ],
    summary:
      "A transport management system that runs freight from quote to paid invoice. I work across the Angular Company Portal and the .NET API behind it: dispatch, warehouses, hubs, invoicing and reports.",
    overview:
      "RushHour was built inside a working New Jersey freight company, which still runs its operation on it. Dispatchers, drivers and customers share one order record across a web portal, a React Native driver app for iOS and Android, and a customer portal, with card payments and QuickBooks Online export at the end of the chain. A Telegram bot lets people message each other instantly. The portal runs in English and right-to-left Hebrew.",
    problemStatement:
      "A freight order passes through sales, dispatch, a warehouse, a driver and accounting. When each of them keeps a separate record, the same load gets typed again and again, and nobody is sure which copy is right. The platform also has to coordinate several outside systems, such as truck telematics and accounting.",
    solutionApproach: [
      "Work on the Angular portal and the ASP.NET Core API together, so one feature covers the endpoint, the permission and the screen.",
      "Build warehouse screens around how freight actually arrives: receiving lists, barcode scans, pallets and stock lines.",
      "Extend dispatch without breaking the board that dispatchers keep open all day, including a view with one column per route.",
      "Put new behaviour behind company settings and permissions, because each freight company works differently.",
    ],
    techStack: {
      frontend: ["Angular 21", "TypeScript", "RxJS", "Bootstrap", "SCSS"],
      backend: ["ASP.NET Core (.NET 10)", "C#", "Entity Framework Core", "MySQL", "SignalR"],
      services: ["AWS", "Samsara", "Telegram", "Sentry"],
      devops: ["Docker", "GitHub"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "2,266" },
        { label: "In the Company Portal", value: "1,845" },
        { label: "In the API", value: "412" },
        { label: "Active", value: "2023, 2026" },
      ],
      highlights: [
        "Warehouse receiving, stock, pallets and shipment labels",
        "Hubs and manifests for freight moving between countries",
        "Dispatch board: driver board mode, stops and route status",
        "Invoice fees, waiting time and approval checks",
        "Hub reports, role permissions and company settings",
      ],
      source:
        "GitHub contributor counts for the private repositories, December 2026: Company Portal (1,845 of 13,578), API (412 of 13,065) and Customer Portal (9 of 824).",
    },
    features: [
      "Quotes and orders with multi-stop pickups and deliveries",
      "Drag-and-drop dispatch board with a map and per-stop ETAs",
      "Driver app for iOS and Android with signatures, photos and barcode scans",
      "Truck data from Samsara and messaging through Telegram",
      "Customer portal for booking, tracking and paying",
      "Invoicing, card payments and QuickBooks Online export",
      "Warehouses, hubs and manifests",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["ever-gauzy", "iq-international"],
  },

  "iq-international": {
    id: "iq-international",
    title: "IQ International",
    subtitle: "Online IQ testing with certificates and detailed reports",
    category: "Full Stack",
    status: "Live",
    role: "Full Stack Engineer",
    client: "Robust Digital",
    year: "2026",
    period: "2025 – 2026",
    featured: true,
    demo: "https://iqinternational.org",
    thumbnail: projectCoverPath("iq-international"),
    screenshots: [
      { url: screenshotPath("iq-international", "overview"), caption: "Home page: sample answers and how the test works" },
      { url: screenshotPath("iq-international", "start"), caption: "Start screen for the 30-question test" },
      { url: screenshotPath("iq-international", "pricing"), caption: "Pricing for the trial and the monthly plan" },
    ],
    summary:
      "A 30-question IQ test with a certificate, a performance report and training exercises. I am the largest contributor to both the Next.js site and its Firebase backend.",
    overview:
      "IQ International lets people take an IQ test in the browser at their own pace, then see a score, a printable certificate and a detailed performance report. Subscribers also get training games and further tests. The site is available in English, Spanish and French.",
    problemStatement:
      "The product depends on one long path: test, checkout, report, subscription. It has to hold together across languages, currencies and two payment providers.",
    solutionApproach: [
      "Keep the payment provider separate from the test flow, so Stripe and Solidgate can both serve the same checkout.",
      "Handle payments, reports and reminder emails in Firebase Cloud Functions rather than in the browser.",
      "Add new test types, such as personality and love languages, on the same session and checkout code.",
      "Localise pages, emails and prices together, so no step falls back to the wrong language.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "next-intl", "Zustand"],
      backend: ["Firebase Cloud Functions", "Firestore", "Node.js"],
      services: ["Stripe", "Solidgate", "SendGrid", "PostHog", "Sentry"],
      devops: ["Vercel", "GitHub Actions", "Google Cloud"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "2,147" },
        { label: "Share of all commits", value: "≈ 58%" },
        { label: "In the backend", value: "732" },
        { label: "Active", value: "2025 – 2026" },
      ],
      highlights: [
        "Solidgate and Stripe checkout, including Google Pay",
        "Personality and love-languages tests",
        "Training games for signed-in subscribers",
        "Trial reminder and report emails through SendGrid",
        "Spanish and French translations",
        "Multi-environment Firebase deployment with GitHub Actions",
      ],
      source:
        "GitHub contributor counts for the private repositories, December 2026: frontend (1,415 of 2,674) and backend (732 of 1,050).",
    },
    features: [
      "30 questions that get harder as you go, with skip and return",
      "Printable certificate and performance report",
      "Training exercises and games",
      "Trial and monthly subscription",
      "English, Spanish and French",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["personalitylabs", "pdfily"],
  },

  pdfily: {
    id: "pdfily",
    title: "PDFily",
    subtitle: "Online tools to convert, compress, merge and protect PDFs",
    category: "Full Stack",
    status: "Live · Since rebuilt",
    role: "Full Stack Engineer",
    client: "Robust Digital",
    year: "2025",
    period: "2025",
    featured: true,
    demo: "https://pdfily.org",
    thumbnail: projectCoverPath("pdfily"),
    screenshots: [
      { url: screenshotPath("pdfily", "home"), caption: "PDFily today: start from a file or a tool" },
      { url: screenshotPath("pdfily", "tools"), caption: "PDFily today: the tool directory" },
      { url: screenshotPath("pdfily", "merge"), caption: "PDFily today: merging files" },
    ],
    summary:
      "A subscription product for everyday PDF work. In 2025 I helped build its Next.js and Supabase app: accounts, uploads, the document library, the PDF editor and checkout.",
    overview:
      "PDFily offers browser-based PDF tools, from compression and merging to OCR and redaction. I worked on the 2025 application, a Turborepo of Next.js and shared packages on Supabase. The team has since replaced it with a new site, which is what the link and the screenshots show.",
    problemStatement:
      "People arrive with one file and want it fixed now, so asking them to register first loses them. But their documents still have to stay private, and still be there once they do sign up.",
    solutionApproach: [
      "Let visitors work as anonymous Supabase users, then move their documents across when they sign in.",
      "Protect subscription data with Postgres row-level security, with the schema kept in migrations.",
      "Split configuration, documents, payments, UI and Supabase access into separate workspace packages.",
      "Load each uploaded file straight into the PDF editor, with a visible progress state.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "next-intl", "TanStack Query"],
      backend: ["Supabase", "PostgreSQL", "Edge Functions"],
      services: ["Stripe", "Apryse WebViewer", "SendGrid", "S3 storage"],
      devops: ["Turborepo", "pnpm", "Vercel"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "494" },
        { label: "Share of all commits", value: "≈ 42%" },
        { label: "Active", value: "Mar – Dec 2025" },
      ],
      highlights: [
        "Anonymous sign-up with document transfer on login",
        "Drag-and-drop uploads, document library and deletion",
        "PDF editor integration",
        "Subscriptions table with row-level security",
        "Shared Turborepo packages for config, documents and Supabase",
        "Translations for checkout, settings and documents",
      ],
      source:
        "GitHub contributor counts for the 2025 application's private repository, December 2026 (494 of 1,180). The current site lives in a separate repository.",
    },
    features: [
      "Compress, merge, repair and protect PDFs",
      "PDF to Excel, and images, Publisher or DWG files to PDF",
      "OCR for scanned pages",
      "Redaction of sensitive information",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["iq-international", "personalitylabs"],
  },

  personalitylabs: {
    id: "personalitylabs",
    title: "PersonalityLabs",
    subtitle: "A 90-question personality test with a full type report",
    category: "Full Stack",
    status: "Live",
    role: "Full Stack Engineer",
    client: "Robust Digital",
    year: "2026",
    period: "2025 – 2026",
    featured: false,
    demo: "https://personalitylabs.org",
    thumbnail: projectCoverPath("personalitylabs"),
    screenshots: [
      { url: screenshotPath("personalitylabs", "home"), caption: "PersonalityLabs home page" },
      { url: screenshotPath("personalitylabs", "start"), caption: "Start screen for the 90-question test" },
      { url: screenshotPath("personalitylabs", "support"), caption: "The support centre" },
    ],
    summary:
      "A personality test that turns 90 everyday questions into a type profile. I set up the Firebase backend, integrated payments and built the support centre.",
    overview:
      "PersonalityLabs asks how you usually think, decide and relate to others, then brings the answers together in a personality profile. It runs on a Next.js front end with Firebase behind it, and offers a short trial followed by a monthly plan.",
    problemStatement:
      "The test is free to start but the report is paid for, so payment events have to match the right person and the right result every time, whichever provider took the payment.",
    solutionApproach: [
      "Started the backend as TypeScript Firebase Cloud Functions, with separate staging and production deployments.",
      "Handled Stripe events and Solidgate webhooks on the server, with the accept-or-reject decision pulled out and tested.",
      "Built a support centre with its own articles, so billing and cancellation questions have a clear answer.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "next-intl", "Zustand"],
      backend: ["Firebase Cloud Functions", "Firestore", "Express"],
      services: ["Stripe", "Solidgate", "PostHog"],
      devops: ["Vercel", "GitHub Actions", "Vitest"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "162" },
        { label: "Share of all commits", value: "≈ 31%" },
        { label: "Share of the backend", value: "≈ 63%" },
        { label: "Active", value: "2025 – 2026" },
      ],
      highlights: [
        "Initial Firebase Cloud Functions backend",
        "Stripe and Solidgate integration",
        "Support centre and its translations",
        "Staging and production deploy workflows",
      ],
      source:
        "GitHub contributor counts for the private repositories, December 2026: frontend (76 of 390) and backend (86 of 137).",
    },
    features: [
      "90 questions with no right or wrong answers",
      "Personality profile and report",
      "Account, history and subscription management",
      "English, Spanish and French",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["iq-international", "pdfily"],
  },

  "ever-teams": {
    id: "ever-teams",
    title: "Ever Teams",
    subtitle: "Open-source work and project-management platform",
    category: "Open Source",
    status: "Open source · Live",
    role: "Contributor (backend APIs)",
    client: "Ever Co.",
    year: "2024",
    period: "2023 – 2024",
    featured: false,
    github: "https://github.com/ever-co/ever-teams",
    demo: "https://ever.team",
    links: [{ label: "Open the app", href: "https://app.ever.team" }],
    thumbnail: projectCoverPath("ever-teams"),
    screenshots: [
      { url: screenshotPath("ever-teams", "reports"), caption: "Reports and dashboards" },
      { url: screenshotPath("ever-teams", "home"), caption: "The Ever Teams website" },
      { url: screenshotPath("ever-teams", "kit"), caption: "Kit, for embedding time tracking in other products" },
    ],
    summary:
      "A Next.js and React Native work-management app built on Ever Gauzy's headless APIs. My part was on the API side: authentication and organization endpoints Teams depends on.",
    overview:
      "Ever Teams is an open work and project-management platform with web, mobile and browser-extension clients. It runs on top of the Ever Gauzy platform, using it as a headless backend.",
    problemStatement:
      "Ever Teams needs team-aware authentication and organization data from Gauzy's APIs, which were originally designed around Gauzy's own Angular app.",
    solutionApproach: [
      "Updated authentication APIs to include teams in the response.",
      "Fixed the user-organization list API and missing backend relations Teams relied on.",
    ],
    techStack: {
      frontend: ["Next.js", "React", "React Native (Expo)", "TypeScript"],
      backend: ["Ever Gauzy APIs", "NestJS"],
      services: [],
      devops: ["Nx", "Docker"],
    },
    contribution: {
      stats: [
        { label: "Commits in this repo", value: "6" },
        { label: "Active", value: "2023 – 2024" },
      ],
      highlights: [
        "Team-aware authentication APIs",
        "User-organization list API fix",
        "Missing backend relations (#2348)",
      ],
      source:
        "git log on ever-co/ever-teams develop. Most backend work for Teams landed in the Ever Gauzy repository instead.",
    },
    features: ["Team task management", "Time tracking", "Web, mobile and browser-extension clients"],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["ever-gauzy", "ever-traduora"],
  },

  "ever-demand": {
    id: "ever-demand",
    title: "Ever Demand",
    subtitle: "Open commerce platform for on-demand delivery and marketplaces",
    category: "Open Source",
    status: "Open source",
    role: "Full Stack Engineer",
    client: "Ever Co.",
    year: "2022",
    period: "2021 – 2022",
    featured: false,
    github: "https://github.com/ever-co/ever-demand",
    demo: "https://everdemand.co",
    links: [
      { label: "Case study by Ever Tech", href: "https://ever.tech/projects/ever-demand" },
      { label: "My commits", href: "https://github.com/ever-co/ever-demand/commits/develop?author=rahul-rocket" },
    ],
    thumbnail: projectCoverPath("ever-demand"),
    screenshots: [
      { url: screenshotPath("ever-demand", "overview"), caption: "The admin, merchant and customer apps together" },
      { url: screenshotPath("ever-demand", "shop-app"), caption: "Shopping app for customers" },
      { url: screenshotPath("ever-demand", "shop-web"), caption: "Shopping website" },
      { url: screenshotPath("ever-demand", "merchant"), caption: "Merchant tablet app for orders and products" },
      { url: screenshotPath("ever-demand", "admin"), caption: "Admin website" },
    ],
    summary:
      "A real-time commerce platform for on-demand delivery, with separate apps for customers, merchants, carriers and admins. I took all five of its Angular and Ionic apps to Angular 13 and got every one building and running again.",
    overview:
      "Ever Demand is an open-source platform for building an on-demand store or a multi-vendor marketplace. Customers order from a mobile app or a website, merchants handle orders on a tablet, carriers deliver with their own app, and an admin site manages all of it. Everything is written in TypeScript and updates in real time.",
    problemStatement:
      "New features were on hold until the whole platform was on current versions. The dependencies had been bumped, but the code had not caught up. Five client apps and the API share common packages, so one break in the shared code stopped all of them from building.",
    solutionApproach: [
      "Worked through the build one package at a time: the shared code, the API, then the shop, carrier, merchant and admin apps.",
      "Moved all five client apps and their shared Angular package from version 12 to 13, and rebuilt the shopping website's project structure to match.",
      "Finished the changes that Apollo Client 3, RxJS 7 and Mongoose 6 needed in the code.",
      "Fixed what had stopped working in the apps themselves: orders, nearby products, customer filters, forms and notifications.",
      "Cleared build warnings and removed duplicate components along the way.",
    ],
    techStack: {
      frontend: ["Angular", "Ionic", "TypeScript", "RxJS", "Nebular / ngx-admin", "Apollo Client"],
      backend: ["NestJS", "Node.js", "GraphQL", "Socket.IO", "InversifyJS", "MongoDB", "Mongoose"],
      services: ["Stripe"],
      devops: ["Lerna", "Docker"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "79" },
        { label: "Rank among contributors", value: "6th" },
        { label: "Active", value: "Oct 2021 – Jan 2022" },
      ],
      highlights: [
        "Angular 12 to 13 upgrade for all five client apps",
        "Build repairs for the shop, carrier, merchant and admin apps",
        "Order loading fixes for Mongoose 6",
        "Location-based product and customer filters",
        "Shopping website restructured for the new Angular version",
      ],
      source: "GitHub contributor counts for ever-co/ever-demand, December 2026 (79 of 1,925).",
    },
    features: [
      "Single-store, multi-store and multi-vendor marketplaces",
      "Customer ordering by mobile app or website",
      "Merchant tablet app for orders and stock",
      "Carrier app with live delivery tracking",
      "Admin site for the whole platform",
      "GraphQL, REST and WebSocket APIs",
    ],
    challenges: [
      {
        challenge: "One break in shared code stopped five apps from building",
        solution:
          "Repaired the common packages and the API as well as each app, so shop, carrier, merchant and admin could all build against the same versions.",
      },
      {
        challenge: "Order pages failed after the move to Mongoose 6",
        solution:
          "Corrected how a single order loads its related records, and made the admin page cope when a store, customer or carrier is missing.",
      },
      {
        challenge: "Product lookups by location returned broken entries",
        solution:
          "Fixed the location lookup in the API and filtered empty results in the apps, so a customer sees only products that are really available near them.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["ever-gauzy", "ever-traduora"],
  },

  "ever-traduora": {
    id: "ever-traduora",
    title: "Ever Traduora",
    subtitle: "Open translation management platform for teams",
    category: "Open Source",
    status: "Open source",
    role: "Full Stack Engineer",
    client: "Ever Co.",
    year: "2024",
    period: "2021 – 2024",
    featured: false,
    github: "https://github.com/ever-co/ever-traduora",
    demo: "https://traduora.co",
    links: [
      { label: "Documentation", href: "https://docs.traduora.co" },
      { label: "Case study by Ever Tech", href: "https://ever.tech/projects/ever-traduora" },
      { label: "My commits", href: "https://github.com/ever-co/ever-traduora/commits/develop?author=rahul-rocket" },
    ],
    thumbnail: projectCoverPath("ever-traduora"),
    screenshots: [
      { url: screenshotPath("ever-traduora", "translations"), caption: "A project's languages" },
      { url: screenshotPath("ever-traduora", "terms"), caption: "The terms in a project" },
      { url: screenshotPath("ever-traduora", "import"), caption: "Importing translations from a CSV file" },
    ],
    summary:
      "A self-hosted workspace where teams manage app translations and deliver them through an API. I protected its exports against CSV injection, made unsafe settings visible, and brought Angular and NestJS up to date.",
    overview:
      "Traduora keeps an app's translations in one place. Teams import and export common formats, edit and review together, and deliver updates over the air through a REST API. Anthony Simon created it, and it moved to Ever in April 2021. My first commits followed in May.",
    problemStatement:
      "Self-hosted software lives on other people's servers, so a security hole or an outdated framework is copied to every installation. Fixes have to be safe for teams to pull in without breaking their projects.",
    solutionApproach: [
      "Stripped the characters that make a spreadsheet run an exported cell as a formula, with tests built from known attack payloads.",
      "Added start-up warnings for installations that still use the default signing secret, or that switch on Google sign-in without its settings.",
      "Upgraded the API from NestJS 8 to 10, then repaired its end-to-end tests so later changes could be trusted.",
      "Took the web app from Angular 12 to 16, and followed up with typed forms.",
      "Returned a proper \"not found\" when a translation or language doesn't exist.",
    ],
    techStack: {
      frontend: ["Angular", "TypeScript", "NGXS", "RxJS", "Bootstrap 4"],
      backend: ["NestJS", "Node.js", "TypeORM", "MySQL", "PostgreSQL"],
      services: ["REST API", "OAuth 2.0"],
      devops: ["Docker", "Kubernetes"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "53" },
        { label: "Rank among contributors", value: "4th" },
        { label: "Active", value: "2021 – 2024" },
      ],
      highlights: [
        "Warnings for the default signing secret, which risked privilege escalation (#432)",
        "CSV injection protection, tested against real payloads",
        "Angular 12 to 16 upgrade (#423)",
        "NestJS 8 to 10 upgrade, with repaired end-to-end tests (#402)",
        "Typed Angular forms across the web app (#427)",
      ],
      source: "GitHub contributor counts for ever-co/ever-traduora, December 2026 (53 of 1,320).",
    },
    features: [
      "JSON, CSV, YAML, XLIFF, Gettext, Java, Apple and Android formats",
      "Team roles and permissions",
      "Over-the-air delivery through a REST API",
      "Instant search across terms and languages",
      "Self-hosting with Docker or Kubernetes",
    ],
    challenges: [
      {
        challenge: "A translation file could carry a spreadsheet attack",
        solution:
          "Anyone can type a translation, and teams open the exported CSV in Excel. Exports now drop the leading characters that turn a cell into a formula, checked against payloads that try to launch programs or leak files.",
      },
      {
        challenge: "Some installations never set their own secret",
        solution:
          "Traduora signs logins with a secret and falls back to a default that is public in its source code. The server now says so clearly when it starts, and a sample settings file shows what to fill in.",
      },
      {
        challenge: "The web app was four Angular versions behind",
        solution:
          "Moved from version 12 to 16 in one pull request covering 34 files, with test and build settings updated to match.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["ever-gauzy", "ever-demand"],
  },

  splity: {
    id: "splity",
    title: "Splity",
    subtitle: "Shared expenses for trips, flats and families",
    category: "Mobile",
    status: "In development",
    role: "Lead Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Sep – Dec 2026",
    featured: false,
    thumbnail: projectCoverPath("splity"),
    screenshots: [
      { url: screenshotPath("splity", "overview"), caption: "Home, groups and activity in the app, with sample data" },
      { url: screenshotPath("splity", "trip"), caption: "A trip's balances, expenses and settle-up plan" },
      { url: screenshotPath("splity", "expense"), caption: "Adding an expense, tracking a budget and settling a flat" },
    ],
    summary:
      "A mobile-first app for splitting shared costs. It works out who owes whom and suggests a short list of payments that settles the group. I designed and built the app, the API and the website.",
    overview:
      "Friends, flatmates and families record what they spent, and Splity keeps everyone's balance up to date. Groups can set a budget, get a warning as they approach it, and settle up in whatever app they already use to pay. Splity records payments but never moves money itself. It is still in development and has not been released.",
    problemStatement:
      "Shared costs get messy quickly: several people pay, not everyone joins every expense, and a rounding error of one paisa is enough to make people distrust the total.",
    solutionApproach: [
      "Stored every amount as a whole number of paise, so no expense is ever split using decimals.",
      "Kept splitting, balances and settlement in a separate package with no framework or database dependencies.",
      "Built the phone app in Expo and React Native, with a local database so expenses can be added offline and synced later.",
      "Put the business rules behind a NestJS API shared by the app, the website and the admin area.",
    ],
    techStack: {
      frontend: ["React Native", "Expo", "Next.js", "TanStack Query", "TypeScript"],
      backend: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ"],
      services: ["Google sign-in", "Apple sign-in"],
      devops: ["Turborepo", "pnpm", "Vitest"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "1,346" },
        { label: "Share of all commits", value: "≈ 99%" },
        { label: "Active", value: "Sep – Dec 2026" },
      ],
      highlights: [
        "Money, balance and settlement engine with its tests",
        "Phone app with offline expenses and payments",
        "API, sign-in and phone verification",
        "Group budgets with spending alerts",
        "Marketing website and admin area",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (1,346 of 1,356).",
    },
    features: [
      "Groups for trips, flats, events and families",
      "Equal, exact, share and percentage splits",
      "Settle-up plans with fewer payments",
      "Budgets with alerts",
      "Offline recording with later sync",
      "Invite links",
    ],
    challenges: [
      {
        challenge: "Splitting ₹100 three ways leaves a remainder, and losing it makes the ledger wrong.",
        solution: "The engine shares out leftover paise so every split adds up exactly, and randomised tests check that this always holds.",
      },
      {
        challenge: "People add expenses in places with no signal.",
        solution: "The app writes to a local ledger first, marks changes as waiting, and shows any the server refuses.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["kidzorides", "brainboost"],
  },
  kidzorides: {
    id: "kidzorides",
    title: "KidzoRides",
    subtitle: "Ride-on toy car rentals for parties and events",
    category: "Full Stack",
    status: "In development",
    role: "Full Stack Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Jul – Dec 2026",
    featured: false,
    thumbnail: projectCoverPath("kidzorides"),
    screenshots: [
      { url: screenshotPath("kidzorides", "console"), caption: "Bookings in the admin console, with sample data" },
      { url: screenshotPath("kidzorides", "calendar"), caption: "Booking calendar in the admin console, with sample data" },
      { url: screenshotPath("kidzorides", "app"), caption: "Interface prototype of the mobile app: home, cars and car details" },
      { url: screenshotPath("kidzorides", "booking-flow"), caption: "Interface prototype of the mobile app: booking, confirmation and tracking" },
    ],
    summary:
      "A booking platform for renting children's ride-on cars for birthdays, school events and weddings in India. I took over an early prototype and rebuilt its foundations: the API, the database, sign-in and booking rules.",
    overview:
      "Families choose a car, a date and a time, add extras and pay by Razorpay or UPI. The team then delivers, sets up and collects the car, so the admin console covers far more than bookings: drivers, delivery areas, coupons, expenses and customer messages. WhatsApp sits alongside the website as a way to book.",
    problemStatement:
      "The prototype could accept two bookings for the same car at the same time, and its admin sign-in was not secure. For a birthday party business, a double booking is the worst thing that can happen.",
    solutionApproach: [
      "Moved the data from MongoDB to PostgreSQL with Prisma.",
      "Replaced the website's built-in API routes with a separate NestJS API.",
      "Made the database itself refuse overlapping bookings, including the charging time between them.",
      "Split the code into a website, an admin console, an API and mobile apps in one Turborepo.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      backend: ["NestJS", "Prisma", "PostgreSQL", "JWT"],
      services: ["Razorpay", "UPI", "WhatsApp"],
      devops: ["Turborepo", "pnpm"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "554" },
        { label: "Share of all commits", value: "≈ 22%" },
        { label: "Active", value: "Jul – Dec 2026" },
      ],
      highlights: [
        "Move from MongoDB to PostgreSQL",
        "NestJS API replacing the old route handlers",
        "Double-booking protection",
        "Signed admin sessions in place of hard-coded access",
        "Admin console, delivery tracking and mobile app",
      ],
      source:
        "GitHub contributor counts for the private repository, December 2026 (554 of 2,489; most of the rest came from the tool that generated the first prototype).",
    },
    features: [
      "Fleet browsing with live availability",
      "Step-by-step booking with extras",
      "Razorpay and UPI payments",
      "Delivery tracking",
      "Coupons, expenses and reports",
      "Admin console for staff",
    ],
    challenges: [
      {
        challenge: "Two customers could book the same car for the same time if they checked out together.",
        solution: "A PostgreSQL exclusion constraint now rejects the second booking, and an integration test races two bookings to prove it.",
      },
      {
        challenge: "The business logic was tied to MongoDB and spread across many route handlers.",
        solution: "Moved it to the new API and database one area at a time rather than in a single rewrite.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["splity", "yo-parking"],
  },
  planix: {
    id: "planix",
    title: "Planix",
    subtitle: "Project management for teams",
    category: "Full Stack",
    status: "In development",
    role: "Lead Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Jul – Aug 2026",
    featured: false,
    thumbnail: projectCoverPath("planix"),
    screenshots: [
      { url: screenshotPath("planix", "board"), caption: "Project board, with sample data" },
    ],
    summary:
      "A project management tool where companies organise work across workspaces, teams and projects. I built nearly all of it, from the permission model to the board.",
    overview:
      "Planix gives each organisation its own workspaces, teams and projects. Tasks can be viewed as a board, a list, a table or a calendar, and planned into sprints with a burndown chart. Changes appear for everyone as they happen.",
    problemStatement:
      "Several companies share one system, so their data has to stay apart, while people inside each company need different levels of access and an up-to-date view of the same work.",
    solutionApproach: [
      "Modelled organisations, workspaces and teams with role-based access that denies by default.",
      "Built a versioned REST API in NestJS with Prisma and PostgreSQL.",
      "Sent live updates over WebSockets, using Redis to pass them between servers.",
      "Built the interface from a shared component library documented in Storybook.",
      "Recorded major technical choices as short decision documents.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Storybook"],
      backend: ["NestJS 11", "Prisma", "PostgreSQL", "Redis", "WebSockets", "Zod"],
      services: ["S3-compatible storage"],
      devops: ["Turborepo", "pnpm", "Docker"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "252" },
        { label: "Share of all commits", value: "≈ 96%" },
        { label: "Active", value: "Jul – Aug 2026" },
      ],
      highlights: [
        "Organisations, workspaces, teams and permissions",
        "Drag-and-drop board that also works by keyboard",
        "Sprints, backlog and burndown",
        "Live updates and notifications",
        "Shared design system",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (252 of 263).",
    },
    features: [
      "Board, list, table and calendar views",
      "Sprints and backlog",
      "Comments, labels and checklists",
      "Saved views and search",
      "Notification inbox",
      "File attachments and bulk edits",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["creator-os", "ever-teams"],
  },
  brainboost: {
    id: "brainboost",
    title: "BrainBoost",
    subtitle: "Short daily brain-training games",
    category: "Mobile",
    status: "In development",
    role: "Lead Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Aug – Sep 2026",
    featured: false,
    thumbnail: projectCoverPath("brainboost"),
    screenshots: [
      { url: screenshotPath("brainboost", "games"), caption: "The web version on a phone: games list, instructions and Memory Match in play" },
      { url: screenshotPath("brainboost", "catalogue"), caption: "The games list on a desktop" },
    ],
    summary:
      "A Flutter app with 33 short games for memory, focus, logic, maths and language. I built the games, the shared engine under them, the API and the website.",
    overview:
      "Each game takes a minute or two and has several difficulty levels. Players earn experience and coins, keep a daily streak and can start as a guest without giving an email address. The app is in development; a web version is following it, with Memory Match the first game playable there.",
    problemStatement:
      "Building dozens of games one by one would mean repeating timers, scoring, difficulty, accessibility and translation every time, and fixing the same bug in many places.",
    solutionApproach: [
      "Created a game kit and engine so that each game contains only its own rules and board.",
      "Described every game in one file, then generated the code that the app, website and API each need.",
      "Kept game rules free of interface code so they can be tested on their own.",
      "Calculated rewards on the server so scores stay consistent between devices.",
    ],
    techStack: {
      frontend: ["Flutter", "Dart", "Next.js", "React 19", "TypeScript"],
      backend: ["NestJS", "Prisma", "PostgreSQL"],
      services: [],
      devops: ["Docker", "Dart pub workspaces", "pnpm"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "239" },
        { label: "Share of all commits", value: "≈ 98%" },
        { label: "Active", value: "Aug – Sep 2026" },
      ],
      highlights: [
        "33 games on one shared engine",
        "Tool that creates the starting code for a new game",
        "Accounts, rewards, achievements and leaderboards",
        "One design system for app and web",
        "Marketing website and web player",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (239 of 244).",
    },
    features: [
      "Memory, focus, logic, maths and word games",
      "Several difficulty levels per game",
      "Experience, coins and streaks",
      "Guest play",
      "Screen-reader descriptions for game boards",
    ],
    challenges: [
      {
        challenge: "The app, website and API could each drift to a different idea of a game's rules.",
        solution: "Every game is declared once and the rest is generated, with a check that fails when the committed copies are out of date.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["splity", "planix"],
  },
  "creator-os": {
    id: "creator-os",
    title: "CreatorOS",
    subtitle: "AI workspace for content creators",
    category: "AI/ML",
    status: "In development",
    role: "Lead Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Jun – Jul 2026",
    featured: false,
    thumbnail: projectCoverPath("creator-os"),
    screenshots: [
      { url: screenshotPath("creator-os", "workflow"), caption: "Workflow builder showing the YouTube documentary pipeline" },
      { url: screenshotPath("creator-os", "projects"), caption: "Projects, with sample data" },
      { url: screenshotPath("creator-os", "workflows"), caption: "Ready-made workflows" },
    ],
    summary:
      "A platform that takes a content idea through research, script, visuals, voice and publishing with help from AI. I wrote the whole codebase: the web app, the API and the background workers.",
    overview:
      "A creator starts with a short brief and picks a workflow, such as a YouTube documentary, a short vertical video, a LinkedIn carousel or a blog post. CreatorOS runs each stage in order, pausing where a person should approve the result. Brand colours, past work and saved notes guide what the AI produces.",
    problemStatement:
      "Making one video can mean five or six separate tools. Joining them up requires long-running jobs, several AI providers and clear points where a person stays in control.",
    solutionApproach: [
      "Modelled each workflow as a graph of stages that can run one after another or side by side.",
      "Ran AI and media jobs in a separate worker using BullMQ and Redis.",
      "Put AI providers behind one interface, so models can be swapped or used as a fallback.",
      "Assembled final videos with FFmpeg.",
      "Added credit-based billing with Stripe and Razorpay.",
    ],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      backend: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "FFmpeg"],
      services: ["Anthropic", "OpenAI", "Gemini", "Replicate", "Stripe", "Razorpay"],
      devops: ["Turborepo", "pnpm", "S3 / MinIO"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "223" },
        { label: "Share of all commits", value: "100%" },
        { label: "Active", value: "Jun – Jul 2026" },
      ],
      highlights: [
        "Workflow engine and visual builder",
        "Adapters for text, image, voice and video models",
        "Publishing to YouTube and social networks",
        "Organisations, roles and brand kits",
        "Credits and billing",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (223 of 223).",
    },
    features: [
      "Ready-made and custom workflows",
      "Human approval steps",
      "Brand kit and AI memory",
      "Content calendar and templates",
      "Quality check before publishing",
      "Analytics",
    ],
    challenges: [
      {
        challenge: "People can draw a workflow that loops back on itself and would never finish.",
        solution: "The builder refuses the connection as it is drawn, before the workflow can be saved or run.",
      },
    ],
    learnings: [],
    results: [],
    relatedProjects: ["planix", "pdfily"],
  },
  "mozaic-mind": {
    id: "mozaic-mind",
    title: "MozaicMind",
    subtitle: "Personality test with a personalised report",
    category: "Full Stack",
    status: "Client project",
    role: "Full Stack Developer",
    client: "Robust Digital",
    year: "2025",
    period: "2025 – 2026",
    featured: false,
    thumbnail: projectCoverPath("mozaic-mind"),
    screenshots: [
      { url: screenshotPath("mozaic-mind", "home"), caption: "Home page, from a local copy" },
      { url: screenshotPath("mozaic-mind", "support"), caption: "Support centre, from a local copy" },
    ],
    summary:
      "An online personality test that ends in a personalised report, with training and games to follow. As part of the team I worked on payments, subscriptions, the support centre and security updates.",
    overview:
      "Visitors answer a series of guided questions, pay for their result and receive a report on their strengths and areas for growth. Members can then use training material and games. The product is available in English, Spanish and French.",
    problemStatement:
      "Payment has to work smoothly between finishing the test and seeing the report, with prices and company details that vary by country.",
    solutionApproach: [
      "Added one-time Stripe payments beside the existing subscriptions, confirmed by webhook.",
      "Shared plan and price details across the checkout and membership pages.",
      "Built a support centre with translated articles.",
      "Updated Next.js and React when security fixes were released.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Redux Toolkit", "next-intl"],
      backend: ["Firebase Functions", "Firestore", "Firebase Auth"],
      services: ["Stripe", "SendGrid", "PostHog", "Sentry", "Google Tag Manager"],
      devops: ["GitHub", "Node.js 22"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "114" },
        { label: "Share of all commits", value: "≈ 14%" },
        { label: "Active", value: "Jun 2025 – Sep 2026" },
      ],
      highlights: [
        "One-time payments and Stripe webhook",
        "Subscription plans and membership screens",
        "Support centre in three languages",
        "Welcome email and marketing events",
        "Next.js and React security upgrades",
      ],
      source: "GitHub contributor counts for the private frontend and backend repositories, December 2026 (114 of 806).",
    },
    features: [
      "Guided personality test",
      "Personalised report",
      "Training and games",
      "One-time and subscription payments",
      "Three languages",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["iq-international", "personalitylabs"],
  },
  "rapid-tech-plus": {
    id: "rapid-tech-plus",
    title: "Rapid Tech Plus",
    subtitle: "Company website for a software studio",
    category: "Frontend",
    status: "Live",
    role: "Lead Developer",
    client: "Rapid Tech Plus",
    year: "2026",
    period: "Jul – Oct 2026",
    featured: false,
    github: "https://github.com/rapidtechplus/rapidtechplus.github.io",
    demo: "https://rapidtechplus.github.io",
    thumbnail: projectCoverPath("rapid-tech-plus"),
    screenshots: [
      { url: screenshotPath("rapid-tech-plus", "home"), caption: "Home page" },
      { url: screenshotPath("rapid-tech-plus", "services"), caption: "Services page" },
    ],
    summary:
      "The website of Rapid Tech Plus, covering its services, solutions, products and careers. I built it as a fast static site and later led its redesign.",
    overview:
      "The site explains what the studio does, from AI work to web platforms, with separate pages for each service, solution and industry. Every page is generated ahead of time and served from GitHub Pages, so there is no server to run.",
    solutionApproach: [
      "Built the pages with Next.js and exported them as static files.",
      "Kept the content in typed files, so a missing field fails the build instead of reaching visitors.",
      "Generated sharing images and structured data for search engines.",
      "Corrected colour contrast to meet the WCAG AA standard.",
    ],
    techStack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Motion"],
      backend: [],
      services: ["GitHub Pages"],
      devops: ["GitHub Actions"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "55" },
        { label: "Share of all commits", value: "≈ 86%" },
        { label: "Active", value: "Jul – Oct 2026" },
      ],
      highlights: [
        "Site structure and page templates",
        "Rebrand in October 2026",
        "Accessibility fixes",
        "Search and sharing metadata",
      ],
      source: "GitHub contributor counts for the public repository, December 2026 (55 of 64).",
    },
    features: [
      "Service, solution and industry pages",
      "Product and careers pages",
      "Static hosting",
      "Sharing images for each page",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["kidzorides", "splity"],
  },
  postit: {
    id: "postit",
    title: "PostIt",
    subtitle: "Classified ads marketplace for Zambia",
    category: "Full Stack",
    status: "Live",
    role: "Full Stack Developer",
    client: "PostIt",
    year: "2020",
    period: "2019 – 2020",
    featured: false,
    demo: "https://postit.co.zm",
    thumbnail: projectCoverPath("postit"),
    screenshots: [
      { url: screenshotPath("postit", "home"), caption: "Home page: search by city, category or keyword" },
      { url: screenshotPath("postit", "cities"), caption: "Browsing ads by city" },
    ],
    summary:
      "A marketplace where people in Zambia buy and sell locally, from phones to farm equipment. I was its main developer, building the site, the admin panel and the API in Laravel.",
    overview:
      "PostIt lets anyone post an ad under a category and a city, from Lusaka to Livingstone, and lets buyers search, save favourites and message the seller. Paid ad packages and featured listings support the site, and prices are shown in Zambian kwacha.",
    problemStatement:
      "Local buyers and sellers need to find each other by town and category, talk without publishing every contact detail, and be able to report ads that look wrong.",
    solutionApproach: [
      "Modelled ads, categories, cities, packages and reports in Laravel on MySQL.",
      "Built live chat between buyers and sellers with Laravel Echo and Socket.IO.",
      "Gave staff a Backpack admin panel for ads, users, messages, FAQs and reported posts.",
      "Exposed the same features through a token-authenticated API with generated documentation.",
      "Integrated Pesapal alongside PayPal for paid ad packages.",
    ],
    techStack: {
      frontend: ["Blade", "jQuery", "AJAX", "Bootstrap 4"],
      backend: ["Laravel 5.8", "PHP", "MySQL", "JWT", "Socket.IO"],
      services: ["Pesapal", "PayPal", "Social login"],
      devops: ["Laravel Mix", "Apache", "Git"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "268" },
        { label: "Share of all commits", value: "≈ 92%" },
        { label: "Active", value: "2019 – 2020" },
      ],
      highlights: [
        "Ad posting, search and categories",
        "Real-time chat between buyers and sellers",
        "Social login and account management",
        "Admin panel with roles and permissions",
        "Ad reporting and safety tips",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (268 of 290).",
    },
    features: [
      "Search by city, category and keyword",
      "Favourites and real-time chat",
      "Featured ads and paid packages",
      "Ad reporting",
      "API for client apps",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["dickson-rothschild", "ever-gauzy"],
  },

  tawme: {
    id: "tawme",
    title: "Tawme",
    subtitle: "Live booking server for towing and vehicle repair",
    category: "Backend",
    status: "Past project",
    role: "Backend Developer",
    client: "Tawme",
    year: "2020",
    period: "Jun 2020 – May 2021",
    featured: false,
    thumbnail: projectCoverPath("tawme"),
    screenshots: [],
    summary:
      "The real-time server behind an app that connects drivers in trouble with nearby tow trucks and workshops. I was its largest contributor, working mainly on live bookings and location tracking.",
    overview:
      "A customer asks for help, nearby drivers and workshops are invited, and one of them accepts. From then on both sides see each other's position, exchange messages and follow the job from start to finish. The server also handles card payments and notifications.",
    problemStatement:
      "Someone at the roadside needs to know quickly who is coming, how far away they are and what happens if a driver turns the job down.",
    solutionApproach: [
      "Used Socket.IO to send bookings, locations and messages the moment they change.",
      "Found nearby drivers with distance queries in MySQL.",
      "Calculated travel distance and time with Google's Distance Matrix.",
      "Used scheduled jobs to update bookings that are due to start.",
    ],
    techStack: {
      frontend: [],
      backend: ["Node.js", "Express", "Socket.IO", "MySQL"],
      services: ["Stripe", "Firebase Cloud Messaging", "Twilio", "Google Distance Matrix"],
      devops: ["PM2"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "102" },
        { label: "Share of all commits", value: "≈ 47%" },
        { label: "Active", value: "Jun 2020 – May 2021" },
      ],
      highlights: [
        "Live driver location and online status",
        "Booking requests, available jobs and repeat invites",
        "Starting and finishing rides",
        "Travel distance and arrival time",
        "Conversation list with current and past rides",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (102 of 217).",
    },
    features: [
      "Nearby drivers and workshops",
      "Live tracking",
      "Chat between customer and driver",
      "Card payments",
      "Push, SMS and email notifications",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["yo-parking", "postit"],
  },
  "yo-parking": {
    id: "yo-parking",
    title: "Yo Parking",
    subtitle: "API and admin panel for booking parking spaces",
    category: "Backend",
    status: "Past project",
    role: "Backend Developer",
    client: "Yo Parking",
    year: "2020",
    period: "Sep 2020 – Jan 2021",
    featured: false,
    thumbnail: projectCoverPath("yo-parking"),
    screenshots: [],
    summary:
      "The backend for an app where people find and book a parking space nearby. I worked on availability, booking schedules, reminders and the referral programme.",
    overview:
      "Drivers search for parking near a place, check that it is free for the time they need, and pay from a wallet or through Razorpay. Staff manage parking spaces, bookings, users and settings from an admin panel.",
    problemStatement:
      "A booking can cover several days, so the system has to compare every date and time it covers with the bookings already made for that space.",
    solutionApproach: [
      "Stored each booking as a set of scheduled dates and checked new requests against them.",
      "Created those dates in a background job so the request stays quick.",
      "Sent reminders by email and SMS before a booking begins.",
      "Handled referral bonuses through events, separate from sign-up.",
    ],
    techStack: {
      frontend: ["Backpack for Laravel"],
      backend: ["Laravel 7", "PHP", "MySQL", "JWT"],
      services: ["Razorpay", "Firebase Cloud Messaging", "Social and Apple login"],
      devops: ["Git"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "50" },
        { label: "Share of all commits", value: "≈ 29%" },
        { label: "Active", value: "Sep 2020 – Jan 2021" },
      ],
      highlights: [
        "Availability check and booking schedules",
        "Nearby parking by location",
        "Booking cancellation and reminders",
        "Refer-and-earn programme",
        "Roles, permissions and settings",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (50 of 174).",
    },
    features: [
      "Search by location",
      "Availability check",
      "Wallet and Razorpay payments",
      "Booking reminders",
      "Referral bonuses",
      "Admin panel",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["tawme", "kidzorides"],
  },
  "coinsyndicate-bybit": {
    id: "coinsyndicate-bybit",
    title: "CoinSyndicate × ByBit",
    subtitle: "Affiliate sign-up site and browser extension",
    category: "Full Stack",
    status: "Past project",
    role: "Full Stack Developer",
    client: "Coin Syndicate",
    year: "2021",
    period: "Nov – Dec 2021",
    featured: false,
    thumbnail: projectCoverPath("coinsyndicate-bybit"),
    screenshots: [
      { url: screenshotPath("coinsyndicate-bybit", "home"), caption: "Registration page, from a local copy with its video left out" },
    ],
    summary:
      "A registration site for Coin Syndicate's ByBit affiliate campaign, with a Chrome extension that handled the repetitive steps in the affiliate portal. I set up the website project and fixed parts of both.",
    overview:
      "Affiliates registered on a Next.js page. Staff ran a Chrome extension that signed in to ByBit's affiliate portal and set up each campaign, and the site then emailed the affiliate their referral details.",
    solutionApproach: [
      "Built the registration form with Formik and checked its fields with Yup.",
      "Stored registrations and their progress in Firebase.",
      "Sent emails through Postmark templates.",
      "Kept shared settings in one environment file for the site and the extension.",
    ],
    techStack: {
      frontend: ["Next.js", "React 17", "Tailwind CSS 2", "Formik"],
      backend: ["Next.js API routes", "Firebase Realtime Database"],
      services: ["Postmark"],
      devops: ["Chrome Extension (Manifest V3)", "GitHub Actions"],
    },
    contribution: {
      stats: [
        { label: "Commits", value: "24" },
        { label: "Share of all commits", value: "≈ 17%" },
        { label: "Active", value: "Nov – Dec 2021" },
      ],
      highlights: [
        "Landing page and website setup",
        "Extension file structure and sign-in check",
        "Shared environment settings and run scripts",
        "Referral code and email template fixes",
      ],
      source: "GitHub contributor counts for the private repository, December 2026 (24 of 139).",
    },
    features: [
      "Affiliate registration form",
      "Progress tracking for each registration",
      "Automated campaign setup",
      "Referral emails",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["dickson-rothschild", "postit"],
  },
  "dickson-rothschild": {
    id: "dickson-rothschild",
    title: "Dickson Rothschild",
    subtitle: "Portfolio site for a Sydney architecture practice",
    category: "Web",
    status: "Client website",
    role: "Web Developer",
    client: "Dickson Rothschild",
    featured: false,
    demo: "https://www.dicksonrothschild.com.au",
    links: [{ label: "Practice profile on ArchiPro", href: "https://archipro.com.au/professional/dickson-rothschild" }],
    thumbnail: projectCoverPath("dickson-rothschild"),
    screenshots: [
      { url: screenshotPath("dickson-rothschild", "home"), caption: "Home page with full-screen project photography" },
      { url: screenshotPath("dickson-rothschild", "murrah-house"), caption: "Murrah House, in the residences section" },
      { url: screenshotPath("dickson-rothschild", "kooindah-waters"), caption: "Kooindah Waters, in the resorts and hotels section" },
    ],
    summary:
      "The website of a Sydney studio of architects, planners and urban designers. I built its admin panel and news section in custom PHP, and made the photography sharp on every screen.",
    overview:
      "Dickson Rothschild has worked across architecture, planning and urban design since 1993. The site groups its work by type, including multi-residential, mixed use, residences, urban design, resorts and hotels, retail and infrastructure, with pages for services, people and news. Large photographs do most of the talking, so the site is built around them.",
    solutionApproach: [
      "Built an admin panel for managing the site.",
      "Added a news section.",
      "Prepared the display for retina screens, so photographs stay sharp on every device.",
      "Added social media posting.",
    ],
    techStack: {
      frontend: ["HTML", "CSS", "jQuery", "AJAX"],
      backend: ["PHP", "MySQL"],
      services: [],
      devops: ["Apache", "Git"],
    },
    features: [
      "Projects grouped by type",
      "Full-screen image galleries",
      "Services, people and news sections",
      "Admin panel",
    ],
    challenges: [],
    learnings: [],
    results: [],
    relatedProjects: ["postit"],
  },
}

export function getAllProjectSlugs(): string[] {
  return Object.keys(projectsData)
}

// Get project by slug
export function getProjectBySlug(slug: string): Project | null {
  return projectsData[slug] ?? null
}

// Get related projects
export function getRelatedProjects(slugs: string[]): Project[] {
  return slugs
    .map((slug) => projectsData[slug])
    .filter((project): project is Project => Boolean(project))
}
