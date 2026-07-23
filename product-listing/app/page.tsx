'use client'

import { useEffect, useState } from 'react'

type Product = {
  id: string
  name: string
  price: number
  currency: string
  images: string[]
}

const API_URL = 'https://jimmywebsitebackend.vercel.app/api/products?limit=8'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadProducts() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
        const json = await res.json()
        if (!json.success) throw new Error('Backend returned an error')
        setProducts(json.data.products)
      } catch (err) {
        console.error('Error fetching products:', err)
        setError('Could not load products right now.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Products</h1>

        {loading && <ProductGridSkeleton />}

        {!loading && error && (
          <div className="bg-white p-10 rounded-lg shadow-sm text-center">
            <p className="text-gray-500">{error}</p>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="bg-white p-10 rounded-lg shadow-sm text-center">
            <p className="text-gray-500">No products yet. Check back soon.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0]

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <h2 className="font-medium text-gray-900 truncate">{product.name}</h2>
        <p className="mt-1 text-lg font-semibold text-gray-900">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </div>
  )
}

function formatPrice(price: number, currency: string) {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price)
  } catch {
    return `${price} ${currency}`
  }
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
          <div className="aspect-square bg-gray-200" />
          <div className="p-4 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-5 bg-gray-200 rounded w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}