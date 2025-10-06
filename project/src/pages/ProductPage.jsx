import React from 'react'
import { useParams } from 'react-router-dom'
import { useProductDetail } from '../hooks/useProducts'
import Loading from '../components/Loading'
import ErrorBox from '../components/ErrorBox'
import ProductDetail from '../components/ProductDetail'

export default function ProductPage() {
  const { id } = useParams()
  const { data, loading, error } = useProductDetail(id)

  if (loading) return <Loading />
  if (error) return <ErrorBox message={error} />

  return <ProductDetail product={data} />
}
