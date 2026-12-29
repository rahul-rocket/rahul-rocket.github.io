// Projects that are written up but not public yet.
//
// Nothing in the site may import this file: that keeps these entries out of the
// pages, sitemap, search, llms.txt and the client bundle. Their screenshots sit
// in apps/web/unreleased/ because everything under public/ is published.
//
// To release Splity:
//   1. Move its entry back into projectsData, before `kidzorides`, and update
//      its status, period and the "has not been released" sentence.
//   2. Move unreleased/images/projects/splity to public/images/projects/splity.
//   3. Put "splity" back first in relatedProjects for kidzorides and
//      brainboost, and last for rapid-tech-plus.

import { projectCoverPath, screenshotPath } from "./projects-data"
import type { ProjectsData } from "./types"

export const unreleasedProjects: ProjectsData = {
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
}
