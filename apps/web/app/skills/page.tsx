import type { Metadata } from 'next'

import { SkillsSection } from '@/components/sections/skills-section'

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'The languages, frameworks and tools Rahul works with — TypeScript, Angular, NestJS, React, Next.js, .NET, PostgreSQL and more, by year.',
  alternates: { canonical: '/skills' },
}

export default function SkillsPage() {
  return (
    <div className="pt-16">
      <SkillsSection />
    </div>
  )
}
