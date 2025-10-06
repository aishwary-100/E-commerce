import React from 'react'

export default function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Search products..."
      className="border p-2 rounded w-full md:w-64"
    />
  )
}
