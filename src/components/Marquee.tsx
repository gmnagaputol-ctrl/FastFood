const items = [
  '🔥 Open late',
  '🍔 Flame-seared patties',
  '🍟 Hand-cut fries',
  '🥤 Thick shakes',
  '🌿 Zero-waste kitchen',
  '⚡ 15-min delivery',
  '🏆 Voted #1 burger 2024',
]

export default function Marquee() {
  return (
    <div className="relative border-y border-flame-500/20 bg-flame-500/5 py-4 overflow-hidden select-none" aria-hidden>
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-display font-semibold text-cream/70 text-sm tracking-wider uppercase">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
