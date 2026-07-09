import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-start px-6 py-24 sm:py-32">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-500">
        Hi, I'm
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Samiksha Gnawali
      </h1>
      <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
        CS student at Southeastern Louisiana University, passionate about data
        and web development.
      </p>
      <Link
        to="/projects"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
      >
        See My Work →
      </Link>
    </section>
  )
}
