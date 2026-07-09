import SkillBadge from '../components/SkillBadge'

const skills = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C#',
  'React', 'Tailwind CSS', '.NET Core', 'Git',
  'Pandas', 'NumPy', 'Scikit-learn',
]

export default function About() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="font-display text-3xl font-bold tracking-tight">About Me</h1>

      <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
        {/* Swap the src below for your own photo in /public */}
        <img
          src="https://api.dicebear.com/9.x/initials/svg?seed=Samiksha%20Gnawali&backgroundColor=C8102E"
          alt="Samiksha Gnawali"
          className="h-32 w-32 flex-shrink-0 rounded-2xl object-cover"
        />

        <p className="text-base leading-relaxed text-himalaya dark:text-lokta/80">
          I'm a Computer Science student at Southeastern Louisiana University,
          concentrating in Data Science. Originally from Nepal, I grew up
          between the Himalaya and now build things a little closer to sea
          level — full-stack web apps as a Student Developer at the Internet
          Resource Center, and predictive models out of messy datasets for
          fun. Outside of coursework, I serve as Treasurer for Women in
          Technology, running workshops and mentorship events for young women
          getting into tech.
        </p>
      </div>

      <div className="flag-rule mt-12 rounded-full" />

      <h2 className="mt-8 font-display text-xl font-semibold">Skills</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillBadge key={skill} label={skill} />
        ))}
      </div>
    </section>
  )
}
