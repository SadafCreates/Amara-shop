import React, { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Truck, RotateCcw, ShieldCheck } from 'lucide-react'
import { getProductById, PRODUCTS } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addToCart } = useCart()

  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(product?.sizes?.[0])
  const [qty, setQty] = useState(1)
  const [openDetail, setOpenDetail] = useState(true)

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-32 text-center">
        <h1 className="font-display text-3xl mb-4">Product not found</h1>
        <Link to="/shop" className="underline underline-offset-4">
          Back to shop
        </Link>
      </div>
    )
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleBuyNow = () => {
    addToCart(product, { size, qty, openDrawer: false })
    navigate('/checkout')
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-8 pb-24">
      <p className="text-xs text-ink/50 mb-8">
        <Link to="/shop" className="hover:text-ink">Shop</Link> / {product.category} / <span className="text-ink">{product.name}</span>
      </p>

      <div className="grid md:grid-cols-2 gap-8 md:gap-14">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/5] overflow-hidden bg-paper2 mb-3">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={product.gallery[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div className="flex gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-24 overflow-hidden border transition-colors ${
                  activeImage === i ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {product.tag && (
            <span className="inline-block text-[10px] tracking-widest2 uppercase bg-paper2 px-2.5 py-1 mb-4">
              {product.tag}
            </span>
          )}
          <h1 className="font-display text-3xl md:text-4xl leading-tight">{product.name}</h1>
          {product.color && <p className="text-ink/50 mt-2">{product.color}</p>}

          <div className="mt-4 text-xl">
            {product.compareAt && (
              <span className="text-ink/40 line-through mr-2 text-base">${product.compareAt}</span>
            )}
            ${product.price}
          </div>

          <p className="text-ink/70 leading-relaxed mt-6 max-w-md">{product.description}</p>

          {/* Size */}
          {product.sizes?.length > 1 && (
            <div className="mt-8">
              <p className="text-xs tracking-widest2 uppercase text-ink/50 mb-3">Size — {size}</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-[44px] px-3 py-2 text-sm border transition-colors ${
                      size === s ? 'bg-ink text-paper border-ink' : 'border-line hover:border-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div className="mt-8">
            <p className="text-xs tracking-widest2 uppercase text-ink/50 mb-3">Quantity</p>
            <div className="inline-flex items-center border border-line">
              <button className="p-3 hover:text-brass" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button className="p-3 hover:text-brass" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => addToCart(product, { size, qty })}
              className="flex-1 border border-ink text-ink py-4 text-sm tracking-wide hover:bg-ink hover:text-paper transition-colors"
            >
              Add to Bag
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-ink text-paper py-4 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors"
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-8 pt-8 border-t border-line text-center">
            <div className="flex flex-col items-center gap-2">
              <Truck size={18} strokeWidth={1.4} className="text-brass" />
              <span className="text-[11px] text-ink/60">Free shipping $150+</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <RotateCcw size={18} strokeWidth={1.4} className="text-brass" />
              <span className="text-[11px] text-ink/60">30-day returns</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck size={18} strokeWidth={1.4} className="text-brass" />
              <span className="text-[11px] text-ink/60">Secure checkout</span>
            </div>
          </div>

          {/* Details accordion */}
          <div className="mt-8 border-t border-line pt-5">
            <button
              onClick={() => setOpenDetail((o) => !o)}
              className="flex items-center justify-between w-full text-sm tracking-wide uppercase"
            >
              Details &amp; Care
              <span>{openDetail ? '−' : '+'}</span>
            </button>
            <AnimatePresence>
              {openDetail && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden text-sm text-ink/60 space-y-1.5 mt-4"
                >
                  {product.details.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="font-display text-2xl md:text-3xl mb-8">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
