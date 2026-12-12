import { useState } from 'react'
import { testimonials } from '../data/site'

export default function Reviews() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section id="reviews" className="section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">Reviews</span>
          <h2 id="reviews-heading" className="section-title mt-3">
            Loved by <span className="text-gradient">hungry people</span>
          </h2>
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <figure className="card p-8 md:p-12 text-center" aria-live="polite">
            <div className="text-flame-400 text-lg tracking-widest" aria-label={`${t.rating} out of 5 stars`}>
              {'★'.repeat(t.rating)}
            </div>
            <blockquote className="mt-5 font-display text-xl md:text-2xl font-medium leading-relaxed">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-display font-bold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}</p>
            </figcaption>
          </figure>

          <div className="mt-8 flex justify-center gap-3" role="tablist" aria-label="Choose a review">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={i === active}
                aria-label={`Review from ${item.name}`}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500 ${
                  i === active ? 'w-8 bg-flame-500' : 'w-2.5 bg-border hover:bg-flame-500/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
