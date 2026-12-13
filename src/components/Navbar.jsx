import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { id: 1, name: 'Home', path: '/' },
  { id: 2, name: 'About', path: '/about' },
  { id: 3, name: 'Projects', path: '/projects' },
  { id: 4, name: 'Contact', path: '/contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dark = theme === 'dark'

  return (
    <header className="fixed inset-x-0 top-[1.6vw] z-50 px-[4.5vw] max-sm:top-2 max-sm:px-[2vw]">
      <nav className="w-full rounded-3xl bg-plum px-[3vw] py-2 sm:rounded-full sm:py-[1.2vw]">
        <div className="flex items-center justify-between">
          
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="text-3xl text-white sm:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          
          <ul className="hidden flex-1 justify-center gap-[3vw] text-[clamp(0.8rem,3.3vw,4rem)] sm:flex">
            {links.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-bubblegum' : 'font-bold text-white'
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* dark mode switch  */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={`h-7 w-12 shrink-0 rounded-full p-1 sm:h-[clamp(1.5rem,5.8vw,6rem)] sm:w-[clamp(2.75rem,11.5vw,12rem)] ${
              dark ? 'bg-grape' : 'bg-gray-300'
            }`}
          >
            <span
              className={`block aspect-square h-full rounded-full bg-white transition ${
                dark ? 'translate-x-full' : ''
              }`}
            ></span>
          </button>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <ul className="mt-3 space-y-2 border-t border-white/30 pt-3 sm:hidden">
            {links.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  end
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? 'block text-lg font-bold text-bubblegum'
                      : 'block text-lg font-bold text-white'
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}