export default function SkillBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-lokta-line bg-white/60 px-3 py-1.5 font-mono text-sm font-medium text-ink dark:border-himalaya/40 dark:bg-white/5 dark:text-lokta">
      <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
      {label}
    </span>
  )
}
