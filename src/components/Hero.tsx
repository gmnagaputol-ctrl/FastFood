import { useEffect, useState } from 'react'

const stats = [
  { value: '25k+', label: 'Happy customers' },
  { value: '4.9★', label: 'Average rating' },
  { value: '15 min', label: 'Delivery time' },
]

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => setLoaded(true), [])

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-flame-500/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-flame-600/10 blur-3xl" />

      <div className="container px-5 md:px-10 grid lg:grid-cols-2 gap-14 items-center">
        {/* Copy */}
        <div className={`transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-flame-500 animate-pulse" aria-hidden />
            Open now · Delivery in 15 minutes
          </span>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Real fire.<br />
            <span className="text-gradient">Real flavor.</span><br />
            Fast food, elevated.
          </h1>

          <p className="mt-6 text-lg text-muted max-w-lg leading-relaxed">
            Smash burgers seared over open flame, hand-cut fries, thick shakes — made from
            market-fresh ingredients and delivered before your song ends.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#menu" className="btn-primary">
              Order Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#book" className="btn-ghost">Book a Table</a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl md:text-3xl font-bold text-cream">{s.value}</dd>
                <dd className="text-sm text-muted mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className={`relative transition-all duration-700 delay-150 ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}>
          <div className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden className="absolute inset-0 -z-10 rounded-full bg-flame-500/20 blur-[100px]" />
            <img
              src="/img/burger-classic.jpg"
              alt="Signature smash burger with melted cheese and toasted bun"
              width={800}
              height={800}
              className="w-full aspect-square object-cover rounded-[2.5rem] shadow-card"
              loading="eager"
            />

            {/* floating badges */}
            <div className="absolute -left-4 top-8 bg-ink-800/90 backdrop-blur border border-border rounded-2xl px-4 py-3 shadow-card animate-float">
              <p className="text-xs text-muted">Today&apos;s special</p>
              <p className="font-display font-bold text-flame-400">Fire Pit · $10.90</p>
            </div>

            <div className="absolute -right-4 bottom-24 bg-ink-800/90 backdrop-blur border border-border rounded-2xl px-4 py-3 shadow-card animate-floatSlow">
              <p className="font-display font-bold text-cream">★★★★★</p>
              <p className="text-xs text-muted">&quot;Best in the city&quot; — 2,400 reviews</p>
            </div>

            <div className="absolute -bottom-5 left-10 bg-flame-500 text-cream rounded-2xl px-5 py-3 shadow-glow animate-float">
              <p className="font-display font-bold text-sm">15-min promise</p>
              <p className="text-xs text-cream/80">Late? It&apos;s on us.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
