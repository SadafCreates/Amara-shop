import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, CheckCircle2 } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

const SHIPPING = 12
const TAX_RATE = 0.0

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const shipping = lines.length === 0 ? 0 : subtotal >= 150 ? 0 : SHIPPING
  const tax = subtotal * TAX_RATE
  const total = subtotal + shipping + tax

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setPlaced(true)
      clearCart()
    }, 900)
  }

  if (placed) {
    return (
      <div className="max-w-lg mx-auto px-5 py-32 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
          <CheckCircle2 size={48} strokeWidth={1.2} className="text-brass mx-auto mb-6" />
          <h1 className="font-display text-3xl mb-3">Order confirmed</h1>
          <p className="text-ink/60 mb-8">
            Thank you — a confirmation has been sent to your email. Your order is being prepared
            in the studio.
          </p>
          <Link to="/shop" className="inline-block bg-ink text-paper px-7 py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-5 py-32 text-center">
        <h1 className="font-display text-3xl mb-4">Nothing to check out</h1>
        <p className="text-ink/60 mb-8">Your bag is empty.</p>
        <Link to="/shop" className="inline-block bg-ink text-paper px-7 py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors">
          Back to Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-24">
      <h1 className="font-display text-4xl mb-10">Checkout</h1>
      <div className="grid md:grid-cols-5 gap-12">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-10">
          <div>
            <h2 className="text-xs tracking-widest2 uppercase text-ink/50 mb-4">Contact</h2>
            <input required type="email" placeholder="Email address" className="w-full border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
          </div>

          <div>
            <h2 className="text-xs tracking-widest2 uppercase text-ink/50 mb-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="First name" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="Last name" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="Address" className="col-span-2 border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="City" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="Postal code" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="Country" className="col-span-2 border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
            </div>
          </div>

          <div>
            <h2 className="text-xs tracking-widest2 uppercase text-ink/50 mb-4 flex items-center gap-2">
              Payment <Lock size={12} />
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="Card number" className="col-span-2 border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="MM / YY" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
              <input required placeholder="CVC" className="border border-line bg-transparent px-4 py-3 text-sm outline-none focus:border-ink" />
            </div>
            <p className="text-[11px] text-ink/40 mt-3">This is a demo checkout — no payment is actually processed.</p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-paper py-4 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors disabled:opacity-60"
          >
            {submitting ? 'Placing order…' : `Place Order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="md:col-span-2">
          <div className="border border-line p-6">
            <h2 className="font-display text-xl mb-5">Order Summary</h2>
            <ul className="space-y-4 mb-5 max-h-64 overflow-y-auto thin-scroll pr-1">
              {lines.map((l) => (
                <li key={l.lineId} className="flex gap-3">
                  <div className="relative shrink-0">
                    <img src={l.image} alt={l.name} className="w-14 h-16 object-cover bg-paper2" />
                    <span className="absolute -top-2 -right-2 bg-ink text-paper text-[10px] h-5 w-5 rounded-full flex items-center justify-center">
                      {l.qty}
                    </span>
                  </div>
                  <div className="flex-1 flex justify-between text-sm">
                    <div>
                      <p>{l.name}</p>
                      <p className="text-xs text-ink/50">Size {l.size}</p>
                    </div>
                    <span>${(l.price * l.qty).toFixed(2)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink/60">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/60">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t border-line mt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
