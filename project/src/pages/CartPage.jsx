import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import QuantitySelector from '../components/QuantitySelector'
import { updateQty, removeItem } from '../store/cartSlice'
import { Link, useNavigate } from 'react-router-dom'

export default function CartPage() {
  const items = useSelector(s => s.cart.items)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const grand = items.reduce((a, b) => a + b.price * b.qty, 0)

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Shopping Cart</h2>
      {items.length === 0 ? (
        <div>Your cart is empty. <Link to="/">Continue shopping</Link></div>
      ) : (
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white p-4 rounded flex items-center gap-4">
              <img src={item.image} alt={item.title} className="h-20 object-contain" />
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                <div className="text-sm">Unit: ₹{(item.price * 82).toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <QuantitySelector value={item.qty} onChange={v => dispatch(updateQty({ id: item.id, qty: v }))} />
                <div className="w-32">Subtotal: ₹{(item.price * 82 * item.qty).toFixed(2)}</div>
                <button onClick={() => dispatch(removeItem(item.id))} className="text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}

          <div className="bg-white p-4 rounded flex justify-between items-center">
            <div className="text-lg font-semibold">Grand Total: ₹{(grand * 82).toFixed(2)}</div>
            <button onClick={() => nav('/checkout')} className="px-4 py-2 bg-green-600 text-white rounded">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  )
}
