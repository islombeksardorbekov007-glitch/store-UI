import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Main = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getProducts = async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products')
      setProducts(res.data.products)
      setError(null)
    } catch (err) {
      setError(err)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleRetry = () => {
    setLoading(true)
    setError(null)
    getProducts()
  }

  useEffect(() => {
    let cancelled = false

    axios
      .get('https://dummyjson.com/products')
      .then((res) => {
        if (!cancelled) {
          setProducts(res.data.products)
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err)
          console.error(err)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="products" className="min-h-[80vh] mx-auto max-w-[80%] py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-base-content/70 text-sm mt-1">
            Browse items fetched from DummyJSON API
          </p>
        </div>
        {!loading && !error && (
          <div className="badge badge-primary badge-outline">
            {products.length} items
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center items-center min-h-[50vh]">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : error ? (
        <div role="alert" className="alert alert-error">
          <span>Failed to load products: {error.message}</span>
          <button className="btn btn-sm" onClick={handleRetry}>
            Retry
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="card bg-base-100 shadow-sm hover:shadow-lg transition-shadow border border-base-200"
            >
              <figure className="bg-base-200/50 h-48 p-4">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </figure>
              <div className="card-body p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-ghost badge-sm capitalize">
                    {product.category}
                  </span>
                  <span className="text-xs font-medium text-warning">
                    ★ {product.rating}
                  </span>
                </div>
                <h2 className="card-title text-base line-clamp-1">
                  {product.title}
                </h2>
                <p className="text-xs text-base-content/70 line-clamp-2">
                  {product.description}
                </p>
                <div className="card-actions items-center justify-between mt-2">
                  <span className="text-lg font-bold text-primary">
                    ${product.price}
                  </span>
                  <button className="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Main
