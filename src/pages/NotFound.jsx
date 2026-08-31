import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-5 py-32 text-center">
      <p className="font-display text-6xl mb-4">404</p>
      <h1 className="text-xl mb-4">This page wandered off.</h1>
      <Link to="/" className="inline-block bg-ink text-paper px-7 py-3.5 text-sm tracking-wide hover:bg-brass hover:text-ink transition-colors">
        Back to Home
      </Link>
    </div>
  )
}
