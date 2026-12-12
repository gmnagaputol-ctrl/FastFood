import { useEffect, useState } from 'react'
import { navLinks, contact } from '../data/site'
import { useCart } from '../context/CartContext'

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="grid place-items-center w-10 h-10 rounded-xl bg-flame-500 text-xl shadow-glow group-hover:scale-105 transition-transform">
        🍔
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        Ember<span className="text-flame-500">&amp;</span>Oak
      </span>
    </a>
  )
}

export default function Header({ onCartOpen }: { onCartOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-900/85 backdrop-blur-md border-b border-border/50 py-3' : 'py-5'
      }`}
    >
      <div className="container flex items-center justify-between px-5 md:px-10">
        <Logo />

        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-cream/80 hover:text-flame-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
            className="hidden lg:inline-flex text-sm font-medium text-cream/70 hover:text-flame-400 transition-colors"
          >
            {contact.phone}
          </a>

          <button
            onClick={onCartOpen}
            className="relative grid place-items-center w-11 h-11 rounded-full border border-flame-500/30 text-flame-400 hover:bg-flame-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500"
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 grid place-items-center min-w-[22px] h-[22px] px-1 rounded-full bg-flame-500 text-[11px] font-bold text-cream">
                {count}
              </span>
            )}
          </button>

          <a href="#book" className="btn-primary hidden sm:inline-flex !px-6 !py-2.5 text-sm">
            Book a Table
          </a>

          <button
            className="md:hidden grid place-items-center w-11 h-11 rounded-full border border-border text-cream"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-3 mx-5 rounded-2xl border border-border bg-ink-800/95 backdrop-blur p-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-4 rounded-lg text-cream/90 hover:bg-flame-500/10 hover:text-flame-400 transition-colors font-medium"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
