import { useEffect, useRef, useState } from 'react'
import { featuredProjects } from '../content/projects'
import { ArrowIcon } from './ArrowIcon'

const inquiryHref = 'mailto:kirkorino@gmail.com?subject=Project%20inquiry%20for%20Kirk%20Orino'

const links = [
  { href: '#work', label: 'Work', note: String(featuredProjects.length).padStart(2, '0') },
  { href: '#profile', label: 'Profile', note: 'About' },
  { href: '#process', label: 'Process', note: '4 steps' },
  { href: '#contact', label: 'Contact', note: 'Email · Call' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" aria-label="Kirk Orino, back to top" onClick={() => setOpen(false)}>KO<sup>®</sup></a>
      <nav aria-label="Primary navigation">
        <div className="nav-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <a className="availability-link" href={inquiryHref}>Available for projects <ArrowIcon /></a>
        <button
          ref={button}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      <div className="site-menu" id="site-menu" data-open={open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label} <span>{link.note}</span>
          </a>
        ))}
        <a className="site-menu-cta" href={inquiryHref} onClick={() => setOpen(false)}>Available for projects <ArrowIcon /></a>
      </div>
    </header>
  )
}
