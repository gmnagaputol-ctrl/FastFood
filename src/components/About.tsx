import { features } from '../data/site'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-flame-500/10 blur-3xl" />
          <img
            src="/img/burger-garden.jpg"
            alt="Chef assembling a fresh burger in the Ember & Oak kitchen"
            loading="lazy"
            width={640}
            height={720}
            className="w-full aspect-[8/9] object-cover rounded-[2.5rem] shadow-card"
          />
          <img
            src="/img/fries-rosemary.jpg"
            alt="Hand-cut rosemary fries"
            loading="lazy"
            width={280}
            height={280}
            className="absolute -bottom-8 -right-6 w-36 md:w-44 aspect-square object-cover rounded-3xl border-4 border-ink-900 shadow-card animate-floatSlow"
          />
          <div className="absolute -top-6 -left-6 bg-flame-500 rounded-3xl px-6 py-5 shadow-glow">
            <p className="font-display text-3xl font-extrabold">9+</p>
            <p className="text-sm text-cream/85">years of good fire</p>
          </div>
        </div>

        <div>
          <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">About us</span>
          <h2 id="about-heading" className="section-title mt-3">
            A fast-food kitchen with a <span className="text-gradient">fine-dining conscience</span>
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Ember &amp; Oak started as a food truck in 2016 with one grill, one recipe and a stubborn
            belief: fast food does not have to mean low quality. Nine years later we have a
            restaurant, a devoted lunch rush, and the same stubborn belief.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            We grind our own blend daily, bake our buns every morning, and cook over real flame —
            because fire makes food taste like somewhere you want to be.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card p-5 !rounded-2xl hover:-translate-y-1">
                <span className="text-2xl" aria-hidden>{f.icon}</span>
                <h3 className="mt-3 font-display font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
