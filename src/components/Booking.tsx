import { useState } from 'react'
import type { Reservation } from '../types'
import { contact } from '../data/site'

const times = ['11:30', '12:30', '13:30', '17:30', '18:30', '19:30', '20:30', '21:30']

const today = new Date().toISOString().slice(0, 10)

export default function Booking() {
  const [form, setForm] = useState<Reservation>({
    name: '',
    phone: '',
    date: today,
    time: '19:30',
    guests: 2,
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const update = <K extends keyof Reservation>(key: K, value: Reservation[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate an API call
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <section id="book" className="section" aria-labelledby="book-heading">
      <div className="container">
        <div className="card !bg-ink-800/80 p-8 md:p-14 grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-flame-400 font-semibold text-sm uppercase tracking-widest">Reservations</span>
            <h2 id="book-heading" className="section-title mt-3">
              Book a table, <span className="text-gradient">skip the wait</span>
            </h2>
            <p className="mt-4 text-muted leading-relaxed max-w-md">
              Tables for 1–10 can be booked up to 30 days ahead. Larger group? Give us a call and
              we will set up the back room.
            </p>

            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-sm font-semibold text-flame-400 uppercase tracking-wider">Address</dt>
                <dd className="mt-1 text-cream/90">{contact.address}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-flame-400 uppercase tracking-wider">Phone</dt>
                <dd className="mt-1 text-cream/90">
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-flame-400 transition-colors">
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-flame-400 uppercase tracking-wider">Hours</dt>
                <dd className="mt-1">
                  {contact.hours.map((h) => (
                    <p key={h.days} className="text-cream/90 text-sm flex justify-between max-w-xs">
                      <span>{h.days}</span>
                      <span className="text-muted">{h.time}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {status === 'done' ? (
            <div className="grid place-items-center text-center">
              <div>
                <div className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-3xl">
                  ✓
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">Table requested!</h3>
                <p className="mt-2 text-muted max-w-sm">
                  Thanks {form.name.split(' ')[0] || 'friend'} — we have your request for{' '}
                  {form.guests} on {form.date} at {form.time}. We will text {form.phone || 'you'} to confirm.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                  Book another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 content-start">
              <label className="sm:col-span-2">
                <span className="block text-sm font-medium mb-2 text-cream/90">Full name</span>
                <input
                  required
                  className="input"
                  placeholder="Alex Ember"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                />
              </label>

              <label>
                <span className="block text-sm font-medium mb-2 text-cream/90">Phone</span>
                <input
                  required
                  type="tel"
                  className="input"
                  placeholder="(555) 000-0000"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                />
              </label>

              <label>
                <span className="block text-sm font-medium mb-2 text-cream/90">Guests</span>
                <input
                  required
                  type="number"
                  min={1}
                  max={10}
                  className="input"
                  value={form.guests}
                  onChange={(e) => update('guests', Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
                />
              </label>

              <label>
                <span className="block text-sm font-medium mb-2 text-cream/90">Date</span>
                <input
                  required
                  type="date"
                  min={today}
                  className="input"
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                />
              </label>

              <label>
                <span className="block text-sm font-medium mb-2 text-cream/90">Time</span>
                <select
                  className="input appearance-none"
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                >
                  {times.map((t) => (
                    <option key={t} value={t} className="bg-ink-800">{t}</option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2">
                <span className="block text-sm font-medium mb-2 text-cream/90">Notes (optional)</span>
                <textarea
                  rows={3}
                  className="input resize-none"
                  placeholder="Allergies, high chair, birthday candle…"
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                />
              </label>

              <button type="submit" disabled={status === 'sending'} className="btn-primary sm:col-span-2">
                {status === 'sending' ? 'Sending…' : 'Request Table'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
