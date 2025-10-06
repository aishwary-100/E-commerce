import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col">
      <Link to={`/product/${product.id}`} className="grow">
        <img src={product.image} alt={product.title} className="h-40 mx-auto object-contain" />
        <h3 className="mt-2 text-sm font-medium">{product.title}</h3>
      </Link>
      <div className="mt-3 flex items-center justify-between">
        <div className="font-bold">₹{(product.price * 82).toFixed(2)}</div>
        <Link to={`/product/${product.id}`} className="text-sm text-blue-600">View</Link>
      </div>
    </div>
  )
}
