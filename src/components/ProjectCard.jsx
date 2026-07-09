export default function ProjectCard({ title, description, tags, link }) {
  return (
    <div className="flex flex-col rounded-2xl border border-lokta-line bg-white/50 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-himalaya/30 dark:bg-white/5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-himalaya dark:text-lokta/70">
        {description}
      </p>

      {tags?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-marigold/15 px-2 py-1 font-mono text-xs font-medium text-crimson-dark dark:text-marigold"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-fit items-center gap-1 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-crimson-dark"
      >
        View on GitHub →
      </a>
    </div>
  )
}
