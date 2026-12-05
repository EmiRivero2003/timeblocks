import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Plan your day",
    description:
      "Create and manage time blocks to organize your daily activities.",
  },
  {
    number: "02",
    title: "Stay organized",
    description:
      "Group your activities into personalized, color-coded categories.",
  },
  {
    number: "03",
    title: "Track your time",
    description:
      "Visualize your daily schedule and planned hours in one dashboard.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 py-6">
          <Link href="/" className="flex items-center gap-3 no-underline">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
            </span>

            <span className="text-2xl font-bold">
              Time<span className="text-blue-400">Blocks</span>
            </span>
          </Link>

          <nav aria-label="Authentication" className="flex gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-slate-600 px-4 py-2.5 font-medium text-white no-underline hover:bg-slate-800"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-blue-700 px-4 py-2.5 font-semibold text-white no-underline hover:bg-blue-800"
            >
              Get started
            </Link>
          </nav>
        </header>

        <section className="mx-auto max-w-4xl py-20 text-center sm:py-28">
          <span className="rounded-full border border-blue-400/30 bg-blue-950 px-4 py-2 text-sm font-medium text-blue-200">
            Your personal schedule organizer
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight sm:text-7xl">
            Own your time.
            <span className="mt-2 block text-blue-400">Build your future.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            TimeBlocks helps students and professionals organize their
            schedules, manage their activities, and make every hour count.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white no-underline transition-colors hover:bg-blue-800"
            >
              Start planning
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-slate-600 bg-slate-900 px-8 py-4 font-semibold text-white no-underline transition-colors hover:bg-slate-800"
            >
              Sign in to your account
            </Link>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="pb-20">
          <h2
            id="features-heading"
            className="mb-8 text-center text-3xl font-bold"
          >
            Everything you need to stay organized
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-slate-700 bg-slate-900 p-8"
              >
                <span className="text-3xl font-bold text-blue-400">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>

                <p className="mt-3 leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-700 py-8 text-center text-sm text-slate-300">
          <p>TimeBlocks © 2026. Own your time.</p>
          <p className="mt-2">Designed for a more organized everyday life.</p>
        </footer>
      </div>
    </main>
  );
}
