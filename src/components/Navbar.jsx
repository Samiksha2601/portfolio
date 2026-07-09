import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-50 bg-lokta/90 backdrop-blur dark:bg-ink/90">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          {/* small mountain mark */}
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
            <path d="M1 15L6 5L9.5 10L13 3L21 15H1Z" fill="currentColor" className="text-himalaya dark:text-marigold" />
          </svg>
          Samiksha<span className="text-crimson">.dev</span>
        </NavLink>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 text-sm font-medium sm:flex">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `transition-colors hover:text-crimson ${
                      isActive ? 'text-crimson' : 'text-himalaya dark:text-lokta/70'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark mode"
            className="rounded-full border border-lokta-line p-2 text-sm transition-colors hover:border-crimson dark:border-himalaya"
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      {/* mobile nav */}
      <ul className="flex justify-around border-t border-lokta-line py-2 text-xs font-medium sm:hidden dark:border-himalaya/40">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive ? 'text-crimson' : 'text-himalaya dark:text-lokta/70'
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flag-rule" />
    </header>
  )
}
