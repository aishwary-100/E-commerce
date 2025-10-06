import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../store/cartSlice'
import { useNavigate } from 'react-router-dom'

export default function CheckoutPage() {
  const items = useSelector(s => s.cart.items)
  const dispatch = useDispatch()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [errors, setErrors] = useState({})

  const grand = items.reduce((a, b) => a + b.price * b.qty, 0)

  function validate() {
    const e = {}
    if (!form.name) e.name = 'Required'
    if (!form.email || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.address) e.address = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function place() {
    if (!validate()) return
    dispatch(clearCart())
    alert('Order placed — thank you!')
    nav('/')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      <div className="bg-white p-4 rounded mb-4">
        <h3 className="font-medium">Order Summary</h3>
        <ul className="mt-2 space-y-2">
          {items.map(i => <li key={i.id}>{i.title} x {i.qty} — ₹{(i.price * 82 * i.qty).toFixed(2)}</li>)}
        </ul>
        <div className="mt-2 font-semibold">Total: ₹{(grand * 82).toFixed(2)}</div>
      </div>

      <div className="bg-white p-4 rounded">
        <label className="block">Name
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border w-full p-2 rounded mt-1" />
          {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
        </label>
        <label className="block mt-3">Email
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="border w-full p-2 rounded mt-1" />
          {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
        </label>
        <label className="block mt-3">Address
          <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="border w-full p-2 rounded mt-1" />
          {errors.address && <div className="text-red-600 text-sm">{errors.address}</div>}
        </label>

        <div className="mt-4 flex justify-end">
          <button onClick={place} className="px-4 py-2 bg-blue-600 text-white rounded">Place Order</button>
        </div>
      </div>
    </div>
  )
}

