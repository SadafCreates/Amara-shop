import React from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { lines, removeLine, setQty, subtotal } = useCart()

  if (lines.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-5 py-32 text-center">
        <h1 className="font-display text-3xl mb-4">Your bag is empty</h1>
        <p className="text-ink/60 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="inline-block bg-ink text-paper px-7 py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 pt-12 pb-24">
      <h1 className="font-display text-4xl mb-10">Your Bag</h1>
      <div className="grid md:grid-cols-3 gap-12">
        <ul className="md:col-span-2 divide-y divide-line">
          {lines.map((l) => (
            <li key={l.lineId} className="py-6 flex gap-5">
              <img src={l.image} alt={l.name} className="w-24 h-28 object-cover bg-paper2 shrink-0" />
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-sm">{l.name}</p>
                    <p className="text-xs text-ink/50 mt-1">Size {l.size}</p>
                  </div>
                  <button onClick={() => removeLine(l.lineId)} aria-label="Remove item" className="text-ink/40 hover:text-ink">
                    <X size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-line">
                    <button className="p-2 hover:text-brass" onClick={() => setQty(l.lineId, l.qty - 1)}>
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-xs">{l.qty}</span>
                    <button className="p-2 hover:text-brass" onClick={() => setQty(l.lineId, l.qty + 1)}>
                      <Plus size={13} />
                    </button>
                  </div>
                  <p className="text-sm">${(l.price * l.qty).toFixed(2)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="border border-line p-6 h-fit sticky top-28">
          <h2 className="font-display text-xl mb-5">Summary</h2>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink/60">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span className="text-ink/60">Shipping</span>
            <span className="text-ink/60">Calculated at checkout</span>
          </div>
          <div className="flex justify-between text-base border-t border-line pt-4 mb-6">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            className="block text-center bg-ink text-paper py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link to="/shop" className="block text-center text-sm underline underline-offset-4 mt-4 text-ink/60 hover:text-ink">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
