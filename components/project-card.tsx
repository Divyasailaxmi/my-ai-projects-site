import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h3 className="text-balance font-heading text-2xl font-bold leading-tight text-primary">
        {project.title}
      </h3>
      <p className="mt-4 text-pretty text-base leading-relaxed sm:text-lg">
        {project.description}
      </p>
      <p className="mt-4 flex-1 text-pretty text-base leading-relaxed sm:text-lg">
        <strong className="font-bold text-primary">What went wrong:</strong>{' '}
        {project.wentWrong}
      </p>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants(),
          'mt-6 h-12 w-full gap-2 px-5 text-base font-semibold sm:w-fit',
        )}
      >
        Open project
        <ArrowUpRight aria-hidden="true" className="size-5" />
        <span className="sr-only">
          : {project.title} (opens in a new tab)
        </span>
      </a>
    </article>
  )
}
