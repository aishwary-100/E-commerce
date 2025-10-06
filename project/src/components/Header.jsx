import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const qty = useSelector(s => s.cart.items.reduce((a, b) => a + b.qty, 0))
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold flex items-center gap-2">
          <span className="text-blue-600">Store</span>Mini
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/cart" className="relative inline-block">
            Cart
            <span className="ml-2 inline-block bg-blue-600 text-white rounded-full px-2 text-xs">{qty}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
