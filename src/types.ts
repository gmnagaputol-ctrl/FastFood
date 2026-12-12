// ---------- Menu ----------
export interface MenuItem {
  id: string
  name: string
  desc: string
  price: number
  category: 'burgers' | 'sides' | 'shakes' | 'desserts'
  image: string
  tags?: string[] // e.g. ['popular','spicy','new','veg']
  calories?: number
}

export interface MenuCategory {
  id: MenuItem['category']
  label: string
  emoji: string
}

// ---------- Cart ----------
export type CartLine = { item: MenuItem; qty: number }

// ---------- Reservation ----------
export interface Reservation {
  name: string
  phone: string
  date: string
  time: reservationSlot
  guests: number
  notes?: string
}
type reservationSlot = string

// ---------- Order ----------
export interface DeliveryDetails {
  name: string
  phone: string
  address: string
  zip: string
  notes?: string
}
