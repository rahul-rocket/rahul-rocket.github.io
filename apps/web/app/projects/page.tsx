import type { Metadata } from 'next'

import { ProjectsSection } from '@/components/sections/projects-section'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Products Rahul has worked on: Ever Gauzy, RushHour, IQ International, PDFily and more, with what each one does and the work behind it.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectsSection />
    </div>
  )
}
