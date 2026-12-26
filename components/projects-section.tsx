import { ProjectCard } from '@/components/project-card'
import { projects } from '@/lib/projects'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-4 bg-muted"
    >
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <h2
          id="projects-heading"
          className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
        >
          The projects
        </h2>
        <ul className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
          {projects.map((project) => (
            <li key={project.title}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
