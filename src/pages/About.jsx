import React from 'react'
import { motion } from 'framer-motion'

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-5 md:px-8 pt-16 pb-20 text-center">
        <motion.p initial="hidden" animate="show" variants={fade} className="text-xs tracking-widest2 uppercase text-brass mb-5">
          Our Story
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fade}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-6xl leading-tight"
        >
          Built slowly, by hand, <span className="italic font-light">on purpose.</span>
        </motion.h1>
      </section>

      <section className="aspect-[21/9] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop"
          alt="Amara studio workspace"
          className="w-full h-full object-cover"
        />
      </section>

      <section className="max-w-3xl mx-auto px-5 md:px-8 py-20 space-y-8 text-ink/70 leading-relaxed">
        <p>
          Amara began in 2022 as a one-person studio working out of a converted garage, sewing
          the first run of shirts on a borrowed machine. What started as a search for clothing
          that felt honest — made from real materials, without the churn of seasonal trends —
          slowly grew into a small collective of workshops across Portugal and Italy.
        </p>
        <p>
          Every piece we release is produced in limited runs. We'd rather sell out of something
          good than keep shelves full of something average. That means occasional waitlists, and
          it means every product on this site was chosen — and often re-chosen — with real care.
        </p>
        <p>
          We're still small. Every order is packed by hand in our studio, and every note you send
          us is read by an actual person. Thank you for being here.
        </p>
      </section>

      <section className="bg-paper2 py-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-3 gap-10 text-center">
          {[
            { stat: '04', label: 'Years in the workshop' },
            { stat: '12', label: 'Partner ateliers, worldwide' },
            { stat: '0', label: 'Seasons of throwaway stock' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-5xl mb-2">{s.stat}</p>
              <p className="text-sm text-ink/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
