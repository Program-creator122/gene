import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { chapters, meta } from '../data/story'

const links = [
  { to: '/', label: 'البداية', end: true },
  ...chapters.map((ch) => ({ to: `/chapter/${ch.id}`, label: ch.title })),
  { to: '/law', label: 'قانون الولادة' },
]

export default function NavBar() {
  const [open, setOpen] = React.useState(false)

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">0</span>
          {meta.title}
        </Link>

        <button className="nav-toggle" onClick={() => setOpen((v) => !v)} aria-label="القائمة" aria-expanded={open}>
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
            <path d="M1 1h16M1 7h16M1 13h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
