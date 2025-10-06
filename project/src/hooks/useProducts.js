import { useEffect, useState } from 'react'
import { fetchAllProducts, fetchProductById, fetchCategories } from '../api/products'

// Simple memory cache and localStorage fallback
const MEMORY_CACHE = {
  products: null,
  productById: {},
  categories: null
}

export function useProducts() {
  const [data, setData] = useState(MEMORY_CACHE.products || JSON.parse(localStorage.getItem('products') || 'null'))
  const [loading, setLoading] = useState(!data)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (data) return
    let mounted = true
    setLoading(true)
    fetchAllProducts()
      .then(res => {
        MEMORY_CACHE.products = res
        localStorage.setItem('products', JSON.stringify(res))
        if (mounted) setData(res)
      })
      .catch(err => { if (mounted) setError(err.message) })
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  return { data, loading, error }
}

export function useProductDetail(id) {
  const [data, setData] = useState(MEMORY_CACHE.productById[id] || JSON.parse(localStorage.getItem(`product_${id}`) || 'null'))
  const [loading, setLoading] = useState(!data)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (data) return
    let mounted = true
    setLoading(true)
    fetchProductById(id)
      .then(res => {
        MEMORY_CACHE.productById[id] = res
        localStorage.setItem(`product_${id}`, JSON.stringify(res))
        if (mounted) setData(res)
      })
      .catch(err => { if (mounted) setError(err.message) })
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [id])

  return { data, loading, error }
}

export function useCategories() {
  const [data, setData] = useState(MEMORY_CACHE.categories || JSON.parse(localStorage.getItem('categories') || 'null'))
  const [loading, setLoading] = useState(!data)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (data) return
    let mounted = true
    setLoading(true)
    fetchCategories()
      .then(res => {
        MEMORY_CACHE.categories = res
        localStorage.setItem('categories', JSON.stringify(res))
        if (mounted) setData(res)
      })
      .catch(err => { if (mounted) setError(err.message) })
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  return { data, loading, error }
}
