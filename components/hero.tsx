export function Hero() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <p className="text-base font-medium tracking-wide text-primary-foreground/85">
          By Divya
        </p>
        <h1 className="mt-4 text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          My AI Projects
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground sm:text-xl">
          A small collection of things I built while learning to use AI tools.
          For each one I say what I made, what went wrong and what I checked.
        </p>
        <a
          href="#projects"
          className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-background px-6 text-base font-semibold text-primary transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
        >
          See the four projects
        </a>
      </div>
    </header>
  )
}
