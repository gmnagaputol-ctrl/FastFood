import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import MenuSection from './components/Menu'
import About from './components/About'
import Reviews from './components/Reviews'
undefined
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <Header onCartOpen={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <MenuSection />
        <About />
        <Reviews />
undefined
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  )
}
