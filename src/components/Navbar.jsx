import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

const LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=Apparel', label: 'Apparel' },
  { to: '/shop?category=Home', label: 'Home' },
  { to: '/about', label: 'Journal' },
]

export default function Navbar() {
  const { count, setIsOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-paper overflow-hidden">
        <div className="marquee-track whitespace-nowrap flex text-[11px] tracking-widest2 uppercase py-2">
          {Array(2)
            .fill(
              'Free shipping over $150 \u00A0•\u00A0 Made in small batches \u00A0•\u00A0 30-day returns \u00A0•\u00A0 '
            )
            .join('').repeat(1)}
        </div>
      </div>

      <div
        className={`bg-paper/95 backdrop-blur border-b transition-shadow ${
          scrolled ? 'border-line shadow-[0_1px_0_0_rgba(22,36,28,0.06)]' : 'border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
          <button
            className="md:hidden p-2 -ml-2"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {LINKS.slice(0, 2).map((l) => (
              <NavLink key={l.label} to={l.to} className="group relative text-sm tracking-wide">
                {l.label}
                <span className="absolute left-0 -bottom-1 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </nav>

          <Link
            to="/"
            className="font-display text-2xl md:text-3xl tracking-widest2 absolute left-1/2 -translate-x-1/2 select-none"
          >
            AMARA
          </Link>

          <div className="flex items-center gap-4 md:gap-6">
            <button aria-label="Search" className="hidden md:inline-flex p-1 hover:text-brass transition-colors">
              <Search size={19} strokeWidth={1.5} />
            </button>
            <nav className="hidden md:flex items-center gap-8">
              {LINKS.slice(2).map((l) => (
                <NavLink key={l.label} to={l.to} className="group relative text-sm tracking-wide">
                  {l.label}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
                </NavLink>
              ))}
            </nav>
            <button
              aria-label="Open cart"
              onClick={() => setIsOpen(true)}
              className="relative p-1 hover:text-brass transition-colors"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brass text-ink text-[10px] leading-none font-medium rounded-full h-4 w-4 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-ink text-paper flex flex-col p-6 md:hidden">
          <div className="flex justify-between items-center mb-10">
            <span className="font-display text-2xl tracking-widest2">AMARA</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                className="font-display text-3xl"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
