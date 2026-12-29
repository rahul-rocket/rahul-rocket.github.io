import { Database, FlaskConical, GitBranch, Palette, Server, Sparkles, type LucideIcon } from "lucide-react"

/**
 * Years are the first and last in which the author committed to a repository
 * built on the technology, read from GitHub in December 2026. They replace
 * self-assessed percentages, which nobody could check.
 */
export interface Skill {
  name: string
  from: number
  to: number
}

export interface SkillCategory {
  title: string
  icon: LucideIcon
  bgColor: string
  borderColor: string
  skills: Skill[]
}

/** Skill categories, shared by the /skills page and the /resume page. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend & Mobile",
    icon: Palette,
    bgColor: "bg-spectrum-1/10",
    borderColor: "hover:border-spectrum-1/50",
    skills: [
      { name: "TypeScript", from: 2020, to: 2026 },
      { name: "Angular", from: 2020, to: 2026 },
      { name: "React", from: 2025, to: 2026 },
      { name: "Next.js", from: 2025, to: 2026 },
      { name: "Tailwind CSS", from: 2025, to: 2026 },
      { name: "React Native (Expo)", from: 2026, to: 2026 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    bgColor: "bg-spectrum-2/10",
    borderColor: "hover:border-spectrum-2/50",
    skills: [
      { name: "Node.js", from: 2020, to: 2026 },
      { name: "NestJS", from: 2020, to: 2026 },
      { name: "Firebase Functions", from: 2025, to: 2026 },
      { name: "ASP.NET Core (C#)", from: 2026, to: 2026 },
      { name: "Laravel (PHP)", from: 2019, to: 2020 },
    ],
  },
  {
    title: "Data",
    icon: Database,
    bgColor: "bg-spectrum-3/10",
    borderColor: "hover:border-spectrum-3/50",
    skills: [
      { name: "PostgreSQL", from: 2020, to: 2026 },
      { name: "TypeORM", from: 2020, to: 2026 },
      { name: "MikroORM", from: 2024, to: 2026 },
      { name: "Supabase", from: 2025, to: 2026 },
      { name: "Firestore", from: 2025, to: 2026 },
      { name: "Prisma", from: 2026, to: 2026 },
    ],
  },
  {
    title: "AI & Payments",
    icon: Sparkles,
    bgColor: "bg-spectrum-1/10",
    borderColor: "hover:border-spectrum-1/50",
    skills: [
      { name: "Stripe", from: 2025, to: 2026 },
      { name: "Solidgate", from: 2025, to: 2026 },
      { name: "Anthropic API", from: 2026, to: 2026 },
      { name: "OpenAI API", from: 2026, to: 2026 },
    ],
  },
  {
    title: "Build & Delivery",
    icon: GitBranch,
    bgColor: "bg-spectrum-2/10",
    borderColor: "hover:border-spectrum-2/50",
    skills: [
      { name: "Docker", from: 2020, to: 2026 },
      { name: "Nx", from: 2020, to: 2026 },
      { name: "GitHub Actions", from: 2025, to: 2026 },
      { name: "Turborepo", from: 2025, to: 2026 },
      { name: "Vercel", from: 2025, to: 2026 },
    ],
  },
  {
    title: "Testing & Monitoring",
    icon: FlaskConical,
    bgColor: "bg-spectrum-3/10",
    borderColor: "hover:border-spectrum-3/50",
    skills: [
      { name: "Jest", from: 2025, to: 2026 },
      { name: "Vitest", from: 2025, to: 2026 },
      { name: "Sentry", from: 2025, to: 2026 },
      { name: "Playwright", from: 2026, to: 2026 },
    ],
  },
]

const allSkills = skillCategories.flatMap((category) => category.skills)

/** The span every skill's bar is drawn against. */
export const skillYears = {
  first: Math.min(...allSkills.map((skill) => skill.from)),
  last: Math.max(...allSkills.map((skill) => skill.to)),
}

/** "2020 – 2026", or "2026" when it is a single year. */
export function skillSpan({ from, to }: Skill): string {
  return from === to ? `${from}` : `${from} – ${to}`
}

export interface StackPeriod {
  years: string
  title: string
  description: string
  stack: string[]
}

/** What most of the commits were in, newest first. */
export const stackByYear: StackPeriod[] = [
  {
    years: "2026",
    title: "TypeScript products, plus Angular and .NET",
    description:
      "SaaS products on Next.js, NestJS and Prisma, alongside RushHour's Angular portal and the ASP.NET Core API behind it.",
    stack: ["Next.js", "React 19", "NestJS", "Prisma", "PostgreSQL", "Angular 21", "ASP.NET Core", "React Native"],
  },
  {
    years: "2025",
    title: "Next.js on Firebase and Supabase",
    description:
      "Subscription products: IQ International, PersonalityLabs and PDFily. Ever Gauzy continued next to them.",
    stack: ["Next.js 15", "React 19", "Tailwind CSS", "Firebase", "Supabase", "Stripe", "Turborepo"],
  },
  {
    years: "2020 – 2024",
    title: "Angular and NestJS",
    description:
      "Open source at Ever Co., nearly all of it on the Ever Gauzy platform, and a first stretch on the RushHour portal in 2023.",
    stack: ["Angular", "NestJS", "RxJS", "TypeORM", "MikroORM", "PostgreSQL", "MySQL", "Nx"],
  },
  {
    years: "2019 – 2020",
    title: "Laravel and PHP",
    description: "The PostIt marketplace: website, admin panel and API.",
    stack: ["Laravel", "PHP", "MySQL", "jQuery", "Bootstrap"],
  },
]

/** Used on real projects, but not what the work is mainly built on. */
export const alsoUsed = [
  "JavaScript", "RxJS", "SCSS", "Bootstrap", "Nebular", "shadcn/ui", "next-intl", "Zustand", "TanStack Query",
  "Express", "GraphQL", "Socket.IO", "SignalR", "Entity Framework Core", "BullMQ",
  "MySQL", "SQLite", "MongoDB", "Redis", "Drizzle",
  "Electron", "Flutter", "Razorpay", "SendGrid", "PostHog", "Kubernetes", "pnpm",
]
