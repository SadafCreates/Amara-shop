import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const [hovered, setHovered] = useState(false)
  const secondImage = product.gallery?.[1] ?? product.image

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div
          className="relative aspect-[4/5] overflow-hidden bg-paper2"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={product.image}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              hovered ? 'opacity-0' : 'opacity-100'
            }`}
            loading="lazy"
          />
          <img
            src={secondImage}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
          />

          {product.tag && (
            <span className="absolute top-3 left-3 bg-paper/90 text-ink text-[10px] tracking-widest2 uppercase px-2.5 py-1">
              {product.tag}
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              addToCart(product)
            }}
            aria-label={`Add ${product.name} to bag`}
            className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-ink text-paper flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brass hover:text-ink"
          >
            <Plus size={17} strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm md:text-[15px]">{product.name}</h3>
            {product.color && <p className="text-xs text-ink/50 mt-0.5">{product.color}</p>}
          </div>
          <div className="text-sm whitespace-nowrap text-right">
            {product.compareAt && (
              <span className="text-ink/40 line-through mr-1.5">${product.compareAt}</span>
            )}
            <span>${product.price}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
