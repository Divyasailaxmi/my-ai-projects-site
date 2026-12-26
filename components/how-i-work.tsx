const steps = ['1. Start simple.', '2. Test it on hard cases.', '3. Say what still fails.']

export function HowIWork() {
  return (
    <section
      aria-labelledby="how-heading"
      className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2
        id="how-heading"
        className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
      >
        How I work
      </h2>
      <div className="mt-6 max-w-2xl">
        {steps.map((step) => (
          <p
            key={step}
            className="border-b border-border py-4 font-heading text-xl font-semibold first:border-t sm:text-2xl"
          >
            {step}
          </p>
        ))}
      </div>
    </section>
  )
}
