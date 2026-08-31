import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS, CATEGORIES } from '../data/products.js'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category') || 'All'
  const [sort, setSort] = useState('featured')

  const products = useMemo(() => {
    let list =
      activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory)
    list = [...list]
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [activeCategory, sort])

  const setCategory = (cat) => {
    if (cat === 'All') {
      params.delete('category')
    } else {
      params.set('category', cat)
    }
    setParams(params, { replace: true })
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-24">
      <div className="mb-10">
        <p className="text-xs tracking-widest2 uppercase text-brass mb-2">Shop All</p>
        <h1 className="font-display text-4xl md:text-5xl">The Collection</h1>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 mb-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`text-xs tracking-wide uppercase px-4 py-2 border transition-colors ${
                activeCategory === c
                  ? 'bg-ink text-paper border-ink'
                  : 'border-line text-ink/60 hover:border-ink hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-xs uppercase tracking-wide border border-line bg-transparent px-3 py-2 outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {products.length === 0 ? (
        <p className="text-ink/50 py-20 text-center">No products found in this category.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
