'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { useCart } from '@/app/context/CartContext'
import { useReady } from '@/app/hooks/useReady'
import products from '@/data/products.json'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = use(params)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const { addItem } = useCart()
  const ready = useReady()

  const product = products.find((p) => p.id === resolvedParams.id)

  if (!product) {
    return (
      <main className="shop">
        <div className="wrap lost">
          <h1>
            Product Not Found
          </h1>
          <p>
            The product you're looking for doesn't exist.
          </p>
          <Link href="/products" className="btn-main">
            Back to Products
          </Link>
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: categoryEmoji
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const categoryEmoji = {
    Electronics: '💻',
    Apparel: '👕',
    Home: '🏠',
    Books: '📚',
  }[product.category] || '📦'

  const reviewCount = parseInt(product.id.slice(-3)) * 2 + 50
  const daisy = parseInt(product.id.slice(-3)) % 6

  return (
    <main className="shop">
      {/* Header */}
      <section className="crumb">
        <div className="wrap">
          <Link href="/products" className="back">
            ← Back to Products
          </Link>
        </div>
      </section>

      {/* Product */}
      <section className="detail">
        <div className="wrap">
          <div className="two-col-responsive even">
            {/* Image */}
            <div>
              <div className={`pic big daisy-${daisy}`}>
                {categoryEmoji}
              </div>
            </div>

            {/* Info */}
            <div>
              {/* Category */}
              <div className="cat-line">
                <span className="cat up">
                  {product.category}
                </span>
              </div>

              {/* Title */}
              <h1>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="rating">
                <span className="stars">
                  ★★★★☆
                </span>
                <span>
                  ({reviewCount}) reviews
                </span>
              </div>

              {/* Price */}
              <div className="price">
                ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <p>
                {product.description}
              </p>

              {/* Specs */}
              <div className="specs">
                <h3 className="up">
                  Specifications
                </h3>
                <div className="grid-responsive spec-grid">
                  {Object.entries(product.specs || {}).map(([key, value]) => (
                    <div key={key}>
                      <p className="up">
                        {key.replace(/_/g, ' ')}
                      </p>
                      <p>
                        {Array.isArray(value) ? value.join(', ') : String(value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stock */}
              <div className={`stock-line ${product.stock > 10 ? '' : product.stock > 0 ? 'low' : 'out'}`}>
                <p>
                  {product.stock > 0
                    ? product.stock > 10
                      ? '✓ In Stock'
                      : `⚠ Only ${product.stock} left`
                    : '✗ Out of Stock'}
                </p>
              </div>

              {/* Quantity & Add to Cart */}
              <div className={ready ? 'buy' : 'buy waiting'}>
                <fieldset className="stepper">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    −
                  </button>
                  <span>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= product.stock}>
                    +
                  </button>
                </fieldset>

                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0} className="btn-main">
                  {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
