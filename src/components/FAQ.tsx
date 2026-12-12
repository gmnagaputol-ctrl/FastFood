import { useState } from 'react'
import { faqs } from '../data/site'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section !pt-0" aria-labelledby="faq-heading">
      <div className="container max-w-3xl">
        <div className="text-center">
          <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 id="faq-heading" className="section-title mt-3">
            Good <span className="text-gradient">questions</span>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-border rounded-2xl border border-border overflow-hidden">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={isOpen ? 'bg-ink-800/50' : 'bg-transparent'}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-flame-500/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame-500"
                >
                  <span className="font-display font-semibold">{f.q}</span>
                  <span
                    aria-hidden
                    className={`shrink-0 text-flame-400 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  >
                    ＋
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-muted leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
