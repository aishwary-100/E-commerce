import { createSlice } from '@reduxjs/toolkit'

const initial = {
  items: JSON.parse(localStorage.getItem('cart') || '[]')
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: initial,
  reducers: {
    addItem(state, action) {
      // payload: { id, title, price, image, qty }
      const item = action.payload
      const exist = state.items.find(i => i.id === item.id)
      if (exist) {
        exist.qty = Math.min(10, exist.qty + item.qty)
      } else {
        state.items.push(item)
      }
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    updateQty(state, action) {
      const { id, qty } = action.payload
      const it = state.items.find(i => i.id === id)
      if (it) it.qty = qty
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    removeItem(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    clearCart(state) {
      state.items = []
      localStorage.setItem('cart', JSON.stringify(state.items))
    }
  }
})

export const { addItem, updateQty, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
