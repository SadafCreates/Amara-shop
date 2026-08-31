import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/products.js'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  const featured = PRODUCTS.slice(0, 4)
  const bestsellers = PRODUCTS.filter((p) => p.tag === 'Bestseller')

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-16 md:pb-24 grid md:grid-cols-2 gap-10 md:gap-6 items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="order-2 md:order-1">
          <p className="text-xs tracking-widest2 uppercase text-brass mb-5">Autumn Collection — 02</p>
          <h1 className="font-display text-[13vw] leading-[0.95] md:text-6xl lg:text-7xl md:leading-[0.95]">
            Objects for a
            <br />
            <span className="italic font-light">quieter</span> life.
          </h1>
          <p className="mt-6 text-ink/60 max-w-md leading-relaxed">
            Amara is a small, independent studio designing apparel and home goods meant to be
            kept, not replaced — made in limited runs with materials that age well.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors"
            >
              Shop the Collection <ArrowRight size={15} />
            </Link>
            <Link to="/about" className="text-sm underline underline-offset-4 hover:text-brass">
              Our Story
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 md:order-2 relative"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop"
              alt="Model wearing the Amara autumn collection"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-paper border border-line px-5 py-4 max-w-[200px]">
            <p className="font-display text-2xl">04</p>
            <p className="text-xs text-ink/60 mt-1">Years designing considered, small-batch pieces.</p>
          </div>
        </motion.div>
      </section>

      {/* Category strip */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 pb-20">
        {[
          { label: 'Apparel', img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800&auto=format&fit=crop' },
          { label: 'Accessories', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop' },
          { label: 'Home', img: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=800&auto=format&fit=crop' },
          { label: 'Skin', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
        ].map((c) => (
          <Link key={c.label} to={`/shop?category=${c.label}`} className="group relative aspect-[3/4] overflow-hidden block">
            <img
              src={c.img}
              alt={c.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 text-paper text-sm tracking-wide">{c.label}</span>
          </Link>
        ))}
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs tracking-widest2 uppercase text-brass mb-2">Just In</p>
            <h2 className="font-display text-3xl md:text-4xl">New Arrivals</h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-brass">
            View all <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Editorial / signature band */}
      <section className="bg-ink text-paper py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-square overflow-hidden order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop"
              alt="Materials on a studio table"
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 md:order-2"
          >
            <p className="text-xs tracking-widest2 uppercase text-brass mb-5">The Philosophy</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">
              Fewer things, <span className="italic font-light">held longer.</span>
            </h2>
            <p className="text-paper/60 leading-relaxed max-w-md">
              We work with a small circle of workshops across Portugal and Italy, producing in
              limited runs rather than seasons. Every material is chosen to soften, patina and
              improve with use — nothing here is designed to be disposable.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-sm underline underline-offset-4 hover:text-brass">
              Read our story <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs tracking-widest2 uppercase text-brass mb-2">Loved by Many</p>
              <h2 className="font-display text-3xl md:text-4xl">Bestsellers</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {bestsellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="max-w-3xl mx-auto px-5 md:px-8 pb-28 text-center">
        <h3 className="font-display text-2xl md:text-3xl mb-3">Join the studio list</h3>
        <p className="text-ink/60 mb-7">First access to new drops and the occasional note from the workshop.</p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            placeholder="Email address"
            className="flex-1 border border-line bg-transparent px-4 py-3 text-sm focus:border-ink outline-none"
          />
          <button className="bg-ink text-paper px-6 py-3 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  )
}
