import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Minus, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { lines, isOpen, setIsOpen, removeLine, setQty, subtotal } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-ink/40 z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-paper z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-line">
              <h2 className="font-display text-xl">Your Bag ({lines.reduce((s, l) => s + l.qty, 0)})</h2>
              <button onClick={() => setIsOpen(false)} aria-label="Close cart" className="p-1">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto thin-scroll px-6 py-6">
              {lines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-ink/50">
                  <p className="mb-4">Your bag is empty.</p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-sm underline underline-offset-4"
                  >
                    Continue browsing
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {lines.map((l) => (
                    <li key={l.lineId} className="flex gap-4">
                      <img src={l.image} alt={l.name} className="w-20 h-24 object-cover bg-paper2 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <p className="text-sm leading-snug pr-2">{l.name}</p>
                          <p className="text-sm whitespace-nowrap">${l.price * l.qty}</p>
                        </div>
                        <p className="text-xs text-ink/50 mt-1">Size {l.size}</p>
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center border border-line">
                            <button
                              className="p-1.5 hover:text-brass"
                              onClick={() => setQty(l.lineId, l.qty - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-xs">{l.qty}</span>
                            <button
                              className="p-1.5 hover:text-brass"
                              onClick={() => setQty(l.lineId, l.qty + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeLine(l.lineId)}
                            className="text-xs text-ink/50 underline underline-offset-4 hover:text-ink"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-ink/60">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-ink/50">Shipping and taxes calculated at checkout.</p>
                <Link
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-ink text-paper py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors"
                >
                  Checkout — ${subtotal.toFixed(2)}
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
