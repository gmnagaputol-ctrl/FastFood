import { useEffect, useRef } from 'react'
import { useCart } from '../context/CartContext'

const DELIVERY_FEE = 2.99
const FREE_OVER = 25

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, subtotal, setQty, remove, clear } = useCart()
  const panelRef = useRef<HTMLDivElement>(null)

  // Close on Escape + simple focus trap
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    panelRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const delivery = subtotal === 0 || subtotal >= FREE_OVER ? 0 : DELIVERY_FEE
  const total = subtotal + delivery
  const remainingForFree = Math.max(0, FREE_OVER - subtotal)

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink-900/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal={open}
        aria-label="Your order"
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-ink-800 border-l border-border shadow-card flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-display text-xl font-bold">Your order</h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="grid place-items-center w-10 h-10 rounded-full hover:bg-flame-500/10 text-cream/80 hover:text-flame-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500"
          >
            ✕
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex-1 grid place-items-center px-6 text-center">
            <div>
              <div className="text-5xl" aria-hidden>🛒</div>
              <p className="mt-4 font-display text-lg font-bold">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted">Add something delicious from the menu.</p>
              <a href="#menu" onClick={onClose} className="btn-primary mt-6">
                Browse menu
              </a>
            </div>
          </div>
        ) : (
          <>
            {remainingForFree > 0 && (
              <div className="px-6 py-3 bg-flame-500/10 border-b border-flame-500/20 text-sm text-flame-400">
                Add <strong>${remainingForFree.toFixed(2)}</strong> more for free delivery
              </div>
            )}

            <ul className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {lines.map(({ item, qty }) => (
                <li key={item.id} className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt=""
                    width={72}
                    height={72}
                    className="w-[72px] h-[72px] rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold truncate">{item.name}</p>
                    <p className="text-sm text-flame-400">${item.price.toFixed(2)}</p>
                    <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-border px-2 py-1">
                      <button
                        onClick={() => setQty(item.id, qty - 1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="w-7 h-7 grid place-items-center rounded-full hover:bg-flame-500/15 text-cream/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500"
                      >
                        −
                      </button>
                      <span className="min-w-4 text-center text-sm font-semibold">{qty}</span>
                      <button
                        onClick={() => setQty(item.id, qty + 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="w-7 h-7 grid place-items-center rounded-full hover:bg-flame-500/15 text-cream/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold">${(item.price * qty).toFixed(2)}</p>
                    <button
                      onClick={() => remove(item.id)}
                      className="mt-1 text-xs text-muted hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500 rounded px-1"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-border px-6 py-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery</span>
                <span>{delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-display text-lg font-bold pt-2 border-t border-border">
                <span>Total</span>
                <span className="text-flame-400">${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary w-full mt-2">Place Order · ${total.toFixed(2)}</button>
              <button
                onClick={clear}
                className="w-full text-xs text-muted hover:text-red-400 transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-500 rounded"
              >
                Clear cart
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
