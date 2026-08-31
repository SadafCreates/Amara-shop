import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper mt-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-3xl tracking-widest2">AMARA</span>
          <p className="mt-4 text-sm text-paper/60 max-w-sm leading-relaxed">
            Quiet, well-made objects for everyday ritual — apparel, accessories and home goods
            designed in small batches and built to be kept.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="p-2 border border-paper/20 rounded-full hover:border-brass hover:text-brass transition-colors">
              <Instagram size={16} strokeWidth={1.5} />
            </a>
            <a href="#" aria-label="Email" className="p-2 border border-paper/20 rounded-full hover:border-brass hover:text-brass transition-colors">
              <Mail size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 uppercase text-paper/50 mb-4">Shop</h4>
          <ul className="space-y-2.5 text-sm text-paper/80">
            <li><Link to="/shop?category=Apparel" className="hover:text-brass transition-colors">Apparel</Link></li>
            <li><Link to="/shop?category=Accessories" className="hover:text-brass transition-colors">Accessories</Link></li>
            <li><Link to="/shop?category=Home" className="hover:text-brass transition-colors">Home</Link></li>
            <li><Link to="/shop?category=Skin" className="hover:text-brass transition-colors">Skin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 uppercase text-paper/50 mb-4">About</h4>
          <ul className="space-y-2.5 text-sm text-paper/80">
            <li><Link to="/about" className="hover:text-brass transition-colors">Our Story</Link></li>
            <li><Link to="/about" className="hover:text-brass transition-colors">Materials</Link></li>
            <li><Link to="/about" className="hover:text-brass transition-colors">Shipping &amp; Returns</Link></li>
            <li><Link to="/about" className="hover:text-brass transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5">
        <p className="text-center text-[11px] tracking-widest2 uppercase text-paper/40">
          © {new Date().getFullYear()} Amara Studio — All rights reserved
        </p>
      </div>
    </footer>
  )
}
