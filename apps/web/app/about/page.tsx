import type { Metadata } from 'next'

import { AboutSection } from '@/components/sections/about-section'
import { getAllProjectSlugs } from '@/lib/projects-data'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Rahul — a software developer from Ahmedabad, India, building scalable web applications with TypeScript, Next.js, Angular and NestJS.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection productCount={getAllProjectSlugs().length} />
    </div>
  )
}
