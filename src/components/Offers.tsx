import { useState } from 'react'
import { offers } from '../data/site'

export default function Offers() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(code)
    window.setTimeout(() => setCopied(null), 1500)
  }

  return (
    <section className="section !py-16 md:!py-20" aria-labelledby="offers-heading">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">Offers</span>
          <h2 id="offers-heading" className="section-title mt-3">
            Deals worth <span className="text-gradient">grabbing</span>
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {offers.map((o) => (
            <div key={o.code} className="card p-6 md:p-7 flex flex-col sm:flex-row items-start gap-5">
              <button
                onClick={() => copy(o.code)}
                aria-label={`Copy code ${o.code}`}
                className="shrink-0 px-4 py-2 rounded-xl border border-dashed border-flame-500/50 bg-flame-500/10 font-display font-bold text-flame-400 tracking-wider hover:bg-flame-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500"
              >
                {copied === o.code ? '✓ Copied' : o.code}
              </button>
              <div>
                <h3 className="font-display font-bold text-lg">{o.title}</h3>
                <p className="mt-1 text-sm text-muted leading-relaxed">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
