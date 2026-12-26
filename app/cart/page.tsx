'use client'

import Link from 'next/link'
import { useCart } from '@/app/context/CartContext'
import products from '@/data/products.json'

export default function CartPage() {
  const { items, loaded, removeItem, updateQuantity, clearCart, itemCount } = useCart()

  const getProductStock = (productId: string) => {
    const product = products.find(p => p.id === productId)
    return product?.stock || 0
  }

  const oversoldItems = items.filter(item => item.quantity > getProductStock(item.productId))
  const hasOversoldItems = oversoldItems.length > 0

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + tax + shipping

  if (!loaded) return <main className="shop" aria-busy="true" style={{ minHeight: '70vh' }} />

  if (items.length === 0) {
    return (
      <main className="shop">
        <section className="empty">
          <div className="wrap">
            <div className="big-icon">🛒</div>
            <h1>
              Your Cart is Empty
            </h1>
            <p>
              Start shopping to add items to your cart
            </p>
            <Link href="/products" className="btn-main">
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="shop">
      {/* Header */}
      <section className="crumb">
        <div className="wrap">
          <Link href="/products" className="back">
            ← Back to Products
          </Link>
          <div className="here up">
            Shopping Cart
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="cart-page">
        <div className="wrap">
          {/* Stock Warning Alert */}
          {hasOversoldItems && (
            <div role="alert" aria-live="polite" className="warn">
              <h2 className="up">
                ⚠ Stock Availability Issue
              </h2>
              <p>
                {oversoldItems.map((item, idx) => (
                  <span key={item.productId}>
                    {idx > 0 && ', '}
                    <strong>{item.name}</strong>: {item.quantity} in cart, only {getProductStock(item.productId)} available
                  </span>
                ))}. Please adjust quantities below to proceed.
              </p>
            </div>
          )}

          {/* Page Title */}
          <h1>
            Shopping Cart
          </h1>
          <p className="tally up">
            {itemCount} item{itemCount !== 1 ? 's' : ''} · {items.length} product{items.length !== 1 ? 's' : ''}
          </p>

          {/* Layout */}
          <div className="two-col-responsive">
            {/* Cart Items */}
            <section aria-label="Cart items">
              <div className="lines">
                {items.map((item) => {
                  const stock = getProductStock(item.productId)
                  const isOverstock = item.quantity > stock
                  
                  return (
                    <article key={item.productId} className={`line ${isOverstock ? 'over' : ''}`}>
                      {/* Product Image */}
                      <div className="pic small">
                        {item.image}
                      </div>

                      {/* Product Details */}
                      <div className="line-body">
                        {/* Header */}
                        <div>
                          <h2>
                            {item.name}
                          </h2>
                          <div className="line-facts">
                            {/* Price */}
                            <div>
                              <label className="up">
                                Unit Price
                              </label>
                              <span>
                                ${item.price.toFixed(2)}
                              </span>
                            </div>

                            {/* Stock Info */}
                            <div>
                              <label className="up">
                                Availability
                              </label>
                              <span className={`avail ${isOverstock ? 'over' : ''}`}>
                                {isOverstock ? '✗ Exceeds stock' : `✓ ${stock} available`}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Footer: Quantity & Remove */}
                        <div className="line-foot">
                          {/* Quantity Controls */}
                          <fieldset className="stepper">
                            <legend className="up">
                              Qty
                            </legend>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              aria-label={`Decrease ${item.name} quantity`}>
                              −
                            </button>
                            <span aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              disabled={item.quantity >= stock}
                              aria-label={`Increase ${item.name} quantity${item.quantity >= stock ? ' (at stock limit)' : ''}`}>
                              +
                            </button>
                            <span className="max">
                              max {stock}
                            </span>
                          </fieldset>

                          {/* Line Total & Remove */}
                          <div className="line-sum">
                            <div className="right">
                              <div className="up">
                                Subtotal
                              </div>
                              <div className="price">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                            </div>

                            <button
                              onClick={() => removeItem(item.productId)}
                              aria-label={`Remove ${item.name} from cart`}
                              title="Remove this item" className="remove">
                              ✕
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>

              {/* Clear Cart */}
              <div className="clear">
                <button onClick={clearCart} aria-label="Clear all items from cart">
                  Clear All Items
                </button>
              </div>
            </section>

            {/* Order Summary Sidebar */}
            <aside aria-label="Order summary" className="order-summary-sidebar">
              <div className="summary">
                <h2 className="up">
                  Order Summary
                </h2>

                {/* Line Items */}
                <div className="sums">
                  <div className="row">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="row">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="row">
                    <span>
                      Shipping {subtotal > 100 && <span className="free">(FREE)</span>}
                    </span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="total">
                  <span className="up">
                    Total
                  </span>
                  <span>
                    ${total.toFixed(2)}
                  </span>
                </div>

                {/* CTA Buttons */}
                <div className="ctas">
                  <Link
                    href={hasOversoldItems ? '#' : '/checkout'}
                    onClick={(e) => {
                      if (hasOversoldItems) {
                        e.preventDefault()
                      }
                    }}
                    role={hasOversoldItems ? 'button' : 'link'}
                    aria-disabled={hasOversoldItems} className={`btn-main ${hasOversoldItems ? 'off' : ''}`}>
                    {hasOversoldItems ? 'Fix Stock Issues' : 'Proceed to Checkout'}
                  </Link>

                  <Link href="/products" className="btn-plain">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
