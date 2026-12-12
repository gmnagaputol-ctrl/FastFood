import { useMemo, useState } from 'react'
import { menu, categories } from '../data/menu'
import type { MenuItem } from '../types'
import { useCart } from '../context/CartContext'

const tagStyles: Record<string, string> = {
  popular: 'bg-flame-500/20 text-flame-400 border-flame-500/40',
  spicy: 'bg-red-500/15 text-red-400 border-red-500/40',
  new: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
  veg: 'bg-lime-500/15 text-lime-400 border-lime-500/40',
}

function MenuCard({ item }: { item: MenuItem }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    add(item)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="card group flex flex-col">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={640}
          height={480}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider border backdrop-blur-sm ${tagStyles[tag] ?? 'bg-ink-900/60 text-cream border-border'}`}
            >
              {tag}
            </span>
          ))}
        </div>
        {item.calories != null && (
          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-ink-900/70 backdrop-blur-sm text-[11px] text-cream/80">
            {item.calories} kcal
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug">{item.name}</h3>
          <span className="font-display text-lg font-bold text-flame-400 whitespace-nowrap">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{item.desc}</p>
        <button
          onClick={handleAdd}
          className={`mt-5 w-full btn ${added ? 'bg-emerald-600 text-cream' : 'btn-primary'} !py-3 text-sm`}
        >
          {added ? '✓ Added to cart' : 'Add to Order'}
        </button>
      </div>
    </article>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState<MenuItem['category'] | 'all'>('all')

  const filtered = useMemo(
    () => (active === 'all' ? menu : menu.filter((m) => m.category === active)),
    [active]
  )

  return (
    <section id="menu" className="section" aria-labelledby="menu-heading">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">Our menu</span>
          <h2 id="menu-heading" className="section-title mt-3">
            Fired up &amp; <span className="text-gradient">freshly made</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Everything is cooked to order. Pick your fighter — burgers, sides, shakes and desserts.
          </p>
        </div>

        {/* Category filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Menu categories">
          <button
            role="tab"
            aria-selected={active === 'all'}
            onClick={() => setActive('all')}
            className={`px-5 py-2.5 rounded-full font-display font-semibold text-sm transition-all border ${
              active === 'all'
                ? 'bg-flame-500 text-cream border-flame-500 shadow-glow'
                : 'bg-transparent text-cream/70 border-border hover:border-flame-500/50 hover:text-flame-400'
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={`px-5 py-2.5 rounded-full font-display font-semibold text-sm transition-all border ${
                active === c.id
                  ? 'bg-flame-500 text-cream border-flame-500 shadow-glow'
                  : 'bg-transparent text-cream/70 border-border hover:border-flame-500/50 hover:text-flame-400'
              }`}
            >
              <span className="mr-1.5" aria-hidden>{c.emoji}</span>
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted mt-12">Nothing here yet — check back soon.</p>
        )}
      </div>
    </section>
  )
}
