/** Work history, shared by the /experience, /about and /resume pages and the landing-page preview. */

export interface Experience {
  id: number
  role: string
  company: string
  /** Omitted for independent work, which has no company behind it. */
  companyUrl?: string
  location: string
  duration: string
  type: string
  description: string
  responsibilities: string[]
  /** Measured from the repositories, never estimated. */
  achievements: string[]
  technologies: string[]
  /** Tailwind gradient stops, e.g. "from-spectrum-1 to-spectrum-2". */
  color: string
}

/**
 * Roles, dates and figures follow `projects-data` and the author's commit
 * history on GitHub (December 2026). Private products are described but not
 * named.
 */
export const experiences: Experience[] = [
  {
    id: 1,
    role: "Lead Developer",
    company: "Ever Co.",
    companyUrl: "https://ever.co",
    location: "Ahmedabad, India",
    duration: "2020 - Present",
    type: "Open source",
    description:
      "Core development on Ever Gauzy, an open-source ERP, CRM and HRM platform, with contributions to Ever Teams, Ever Demand and Ever Traduora.",
    responsibilities: [
      "Building NestJS APIs and the Angular portal screens that use them",
      "Time tracking end to end: timer, time logs, screenshots and timesheets",
      "Writing migrations for PostgreSQL, MySQL and SQLite side by side",
      "Supporting TypeORM and MikroORM in one data layer",
      "Integrations with GitHub, Hubstaff, Upwork and Zapier",
    ],
    achievements: [
      "9,000+ commits to Ever Gauzy, about 24% of the project's history",
      "2,000+ pull requests merged",
      "Among the top six contributors to Ever Demand and Ever Traduora",
    ],
    technologies: ["Angular", "NestJS", "TypeScript", "RxJS", "TypeORM", "MikroORM", "PostgreSQL", "MySQL", "Nx", "Docker"],
    color: "from-spectrum-1 to-spectrum-2",
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "RushHour",
    companyUrl: "https://rushhourapp.com",
    location: "Ahmedabad, India",
    duration: "2023, 2026",
    type: "Client product",
    description:
      "A transport management system that runs freight from quote to paid invoice. I work on the Angular Company Portal and the .NET API behind it.",
    responsibilities: [
      "Warehouse receiving, stock, pallets and shipment labels",
      "Hubs and manifests for freight moving between countries",
      "Dispatch board, orders, invoicing and reports",
      "Integrations, role permissions and company settings",
    ],
    achievements: [
      "1,845 commits to the Company Portal",
      "412 commits to the ASP.NET Core API",
    ],
    technologies: ["Angular", "TypeScript", "ASP.NET Core", "C#", "Entity Framework Core", "MySQL", "SignalR"],
    color: "from-spectrum-2 to-spectrum-3",
  },
  {
    id: 3,
    role: "Full Stack Engineer",
    company: "Independent",
    location: "Ahmedabad, India",
    duration: "2026",
    type: "Product development",
    description:
      "SaaS products in private repositories, built as TypeScript monorepos: web app, admin, API, background workers and, for some, a mobile app.",
    responsibilities: [
      "Next.js front ends and NestJS APIs that share typed packages",
      "PostgreSQL schemas and migrations with Prisma",
      "Background jobs on BullMQ and Redis",
      "LLM features behind Anthropic and OpenAI adapters, with validated output",
      "Subscriptions with Stripe and Razorpay",
    ],
    achievements: ["3,300+ commits across five products in 2026"],
    technologies: ["Next.js", "React", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "React Native", "Turborepo"],
    color: "from-spectrum-3 to-spectrum-1",
  },
  {
    id: 4,
    role: "Full Stack Engineer",
    company: "Robust Digital",
    companyUrl: "https://iqinternational.org",
    location: "Ahmedabad, India",
    duration: "2025 - 2026",
    type: "Client products",
    description:
      "Consumer subscription products: IQ International, PersonalityLabs and PDFily. I worked on the Next.js sites and on their Firebase and Supabase backends.",
    responsibilities: [
      "Checkout and subscriptions with Stripe and Solidgate",
      "Firebase Cloud Functions for payments, reports and email",
      "Supabase accounts and row-level security for PDFily",
      "Translations across pages, emails and prices",
    ],
    achievements: [
      "2,147 commits to IQ International, about 58% of the project",
      "494 commits to PDFily, about 42% of the 2025 application",
      "162 commits to PersonalityLabs, about 31% of the project",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Supabase", "Stripe", "Vercel"],
    color: "from-spectrum-1 to-spectrum-2",
  },
  {
    id: 5,
    role: "Full Stack Developer",
    company: "PostIt",
    companyUrl: "https://postit.co.zm",
    location: "Ahmedabad, India",
    duration: "2019 - 2020",
    type: "Client product",
    description: "A classified ads marketplace for Zambia, built with Laravel.",
    responsibilities: [
      "Building the marketplace website and its admin panel",
      "JWT-authenticated API and live updates with Socket.IO",
      "Payments through Pesapal and PayPal",
    ],
    achievements: ["268 commits, about 92% of the project"],
    technologies: ["Laravel", "PHP", "MySQL", "jQuery", "Bootstrap", "Socket.IO"],
    color: "from-spectrum-2 to-spectrum-3",
  },
]

/** The year of the earliest work listed above. */
const FIRST_YEAR = 2019

export const yearsOfExperience = new Date().getFullYear() - FIRST_YEAR
export const teamCount = experiences.filter((experience) => experience.companyUrl).length
export const technologyCount = new Set(experiences.flatMap((experience) => experience.technologies)).size
