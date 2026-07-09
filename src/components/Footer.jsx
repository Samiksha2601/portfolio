export default function Footer() {
  return (
    <footer className="mt-auto">
      <div className="flag-rule" />
      <div className="py-8 text-center text-sm text-himalaya dark:text-lokta/60">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-6 sm:flex-row sm:justify-between">
          <p className="font-mono">
            © {new Date().getFullYear()} Samiksha Gnawali · Hammond, LA 
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com/Samiksha2601"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-crimson"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/samiksha-gnawali/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-crimson"
            >
              LinkedIn
            </a>
            <a href="mailto:samiksha.gnawali@selu.edu" className="hover:text-crimson">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
