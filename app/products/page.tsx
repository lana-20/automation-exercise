'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import products from '@/data/products.json'

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const searchBox = useRef<HTMLInputElement>(null)
  const categoryBox = useRef<HTMLSelectElement>(null)
  const sortBox = useRef<HTMLSelectElement>(null)

  // Pick up anything entered before React was listening
  useEffect(() => {
    if (searchBox.current) setSearchQuery(searchBox.current.value)
    if (categoryBox.current) setSelectedCategory(categoryBox.current.value)
    if (sortBox.current) setSortBy(sortBox.current.value)
  }, [])

  const categories = ['All', ...new Set(products.map((p) => p.category))]

  const filtered = useMemo(() => {
    let result = [...products]

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [searchQuery, selectedCategory, sortBy])

  const categoryEmoji = {
    Electronics: '💻',
    Apparel: '👕',
    Home: '🏠',
    Books: '📚',
  }

  return (
    <main className="shop">
      {/* Header */}
      <section className="title">
        <div className="wrap">
          <span className="eyebrow up">
            <span className="dot"></span>
            Catalog
          </span>
          <h1>
            All Products
          </h1>
          <p>
            Browse our collection of {products.length} products
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="filters">
        <div className="wrap">
          <div className="controls">
            {/* Search */}
            <div>
              <label className="up">
                Search
              </label>
              <input
                ref={searchBox}
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} />
            </div>

            {/* Category */}
            <div>
              <label className="up">
                Category
              </label>
              <select
                ref={categoryBox}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="up">
                Sort
              </label>
              <select
                ref={sortBox}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}>
                <option value="popular">Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="results">
        <div className="wrap">
          {filtered.length > 0 ? (
            <>
              <div className="showing up">
                Showing <strong>{filtered.length}</strong> of <strong>{products.length}</strong> products
              </div>

              <div className="grid-responsive goods">
                {filtered.map((product) => {
                  return (
                    <Link key={product.id} href={`/products/${product.id}`} className="good">
                      <article className="card">
                        <div className="pic">
                          {categoryEmoji[product.category as keyof typeof categoryEmoji] || '📦'}
                        </div>

                        <div className="info">
                          <div className="cat up">
                            {product.category}
                          </div>

                          <h3>
                            {product.name}
                          </h3>

                          <div className="price">
                            ${product.price.toFixed(2)}
                          </div>

                          <div className="stock">
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                          </div>
                        </div>
                      </article>
                    </Link>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="nothing">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
