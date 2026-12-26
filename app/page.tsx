import { Hero } from '@/components/hero'
import { HowIWork } from '@/components/how-i-work'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'
import { WhyItMatters } from '@/components/why-it-matters'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <WhyItMatters />
        <ProjectsSection />
        <HowIWork />
      </main>
      <SiteFooter />
    </>
  )
}
