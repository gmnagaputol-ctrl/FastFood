import { contact, navLinks } from '../data/site'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-ink-800/40">
      <div className="container px-5 md:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-flame-500 text-xl">🍔</span>
              <span className="font-display text-xl font-bold">
                Ember<span className="text-flame-500">&amp;</span>Oak
              </span>
            </div>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              Flame-seared smash burgers and thick shakes, made from market-fresh ingredients in
              Downtown since 2016.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { label: 'Instagram', icon: 'IG' },
                { label: 'Facebook', icon: 'FB' },
                { label: 'X (Twitter)', icon: 'X' },
                { label: 'TikTok', icon: 'TT' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="grid place-items-center w-10 h-10 rounded-full border border-border text-xs font-bold text-muted hover:text-flame-400 hover:border-flame-500/50 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-flame-400">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted hover:text-flame-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-flame-400">Visit</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>{contact.address}</li>
              <li>
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-flame-400 transition-colors">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-flame-400 transition-colors">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-flame-400">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {contact.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-muted">{h.days}</span>
                  <span className="text-cream/80">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Kitchen closes 30 min before doors.</p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} Ember &amp; Oak. All rights reserved.</p>
          <p>Built with fire, in Downtown.</p>
        </div>
      </div>
    </footer>
  )
}
