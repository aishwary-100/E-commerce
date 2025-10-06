import React, { useMemo, useState } from 'react'
import { useProducts, useCategories } from '../hooks/useProducts'
import Loading from '../components/Loading'
import ErrorBox from '../components/ErrorBox'
import ProductGrid from '../components/ProductGrid'
import SearchBar from '../components/SearchBar'
import CategorySelect from '../components/CategorySelect'

export default function HomePage() {
  const { data: products, loading, error } = useProducts()
  const { data: categories } = useCategories()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')

  const list = useMemo(() => {
    if (!products) return []
    return products
      .filter(p => p.title.toLowerCase().includes(q.toLowerCase()))
      .filter(p => cat ? p.category === cat : true)
  }, [products, q, cat])

  if (loading) return <Loading />
  if (error) return <ErrorBox message={error} />

  return (
    <div>
      <div className="flex flex-col md:flex-row items-start gap-3 mb-4">
        <SearchBar value={q} onChange={setQ} />
        <CategorySelect options={categories} value={cat} onChange={setCat} />
      </div>
      <ProductGrid products={list} />
      <div className="section-end mt-8" />
    </div>
  )
}
