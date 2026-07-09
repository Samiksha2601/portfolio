import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'ScholarSpace',
    description:
      'A full-stack platform where students share ideas, publish blogs, and hold collaborative discussions. Built with a normalized database schema and full CRUD functionality.',
    tags: ['React', 'Vite', 'Tailwind', '.NET Core', 'SQL Server'],
    link: 'https://github.com/Samiksha2601',
  },
  {
    title: 'ML Predictive Analytics',
    description:
      'End-to-end exploratory data analysis and supervised ML modeling on real-world datasets, deployed as a web app for real-time predictions.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter'],
    link: 'https://github.com/Samiksha2601',
  },
  {
    title: 'This Portfolio',
    description:
      'My personal site, built to show recruiters what I have built and how to reach me. Designed and coded from scratch with React and Tailwind.',
    tags: ['React', 'Tailwind', 'React Router'],
    link: 'https://github.com/Samiksha2601',
  },
]

export default function Projects() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        A few things I've built recently.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
