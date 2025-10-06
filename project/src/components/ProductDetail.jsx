import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../store/cartSlice'
import QuantitySelector from './QuantitySelector'

export default function ProductDetail({ product }) {
  const [qty, setQty] = useState(1)
  const dispatch = useDispatch()

  if (!product) return null

  const handleAdd = () => {
    dispatch(addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      qty
    }))
    alert('Added to cart')
  }

  return (
    <div className="bg-white p-6 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center justify-center">
        <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <div className="mt-2">Rating: {product.rating?.rate} ({product.rating?.count})</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-4 text-2xl font-semibold">₹{(product.price * 82).toFixed(2)}</div>
        <div className="mt-4 flex items-center gap-3">
          <QuantitySelector value={qty} onChange={setQty} max={5} />
          <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
