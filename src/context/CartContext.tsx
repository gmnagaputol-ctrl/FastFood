import React, { createContext, useContext, useMemo, useReducer } from 'react'
import type { CartLine, MenuItem } from '../types'

type CartAction =
  | { type: 'add'; item: MenuItem; qty: number }
  | { type: 'remove'; id: string }
  | { type: 'setQty'; id: string; qty: number }
  | { type: 'clear' }

function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((l) => l.item.id === action.item.id)
      if (existing) {
        return state.map((l) =>
          l.item.id === action.item.id ? { ...l, qty: l.qty + action.qty } : l
        )
      }
      return [...state, { item: action.item, qty: action.qty }]
    }
    case 'remove':
      return state.filter((l) => l.item.id !== action.id)
    case 'setQty': {
      if (action.qty <= 0) return state.filter((l) => l.item.id !== action.id)
      return state.map((l) => (l.item.id === action.id ? { ...l, qty: action.qty } : l))
    }
    case 'clear':
      return []
  }
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (item: MenuItem, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, [])

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.item.price, 0),
      add: (item, qty = 1) => dispatch({ type: 'add', item, qty }),
      remove: (id) => dispatch({ type: 'remove', id }),
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [lines]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
