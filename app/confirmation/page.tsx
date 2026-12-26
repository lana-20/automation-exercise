'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

interface OrderItem {
  id: string
  name: string
  category: string
  price: number
  quantity: number
}

interface Order {
  items: OrderItem[]
  total: number
}

export default function ConfirmationPage() {
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const lastOrder = sessionStorage.getItem('lastOrder')
    if (lastOrder) {
      setOrder(JSON.parse(lastOrder))
    }
  }, [])

  if (!order) {
    return (
      <main className="shop">
        <section className="empty">
          <div className="wrap">
            <p>
              No order found. Redirecting to products...
            </p>
            <Link href="/products" className="btn-main">
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    )
  }

  const subtotal = order.total
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + tax + shipping

  return (
    <main className="shop">
      {/* Success Section */}
      <section className="done">
        <div className="wrap">
          <div className="tick">✓</div>
          <h1>
            Order Confirmed
          </h1>
          <p>
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="receipt">
        <div className="wrap">
          <div className="receipt-grid">
            {/* Order Details */}
            <div>
              {/* Order Summary Card */}
              <article className="box">
                <h2>
                  Order Summary
                </h2>

                {/* Items */}
                <div className="sums">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="row">
                      <div>
                        <div className="name">
                          {item.name}
                        </div>
                        <div className="small up">
                          {item.category} × {item.quantity}
                        </div>
                      </div>
                      <div>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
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
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="free">FREE</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="total">
                    <span className="up">
                      Total
                    </span>
                    <span>
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </article>

              {/* Confirmation Message */}
              <div className="note">
                <p>
                  <span className="ico">📧</span>
                  A confirmation email has been sent with order details and tracking information.
                </p>
              </div>
            </div>

            {/* Next Steps */}
            <aside>
              <article className="box">
                <h3 className="up">
                  What's Next
                </h3>

                <ul className="ticks">
                  <li>
                    <span className="ico">✓</span>
                    Order being prepared for shipment
                  </li>
                  <li>
                    <span className="ico">✓</span>
                    Tracking details within 24 hours
                  </li>
                  <li>
                    <span className="ico">✓</span>
                    Estimated delivery: 5-7 business days
                  </li>
                </ul>
              </article>
            </aside>
          </div>

          {/* Action Buttons */}
          <div className="ctas">
            <Link href="/" className="btn-plain">
              Back to Home
            </Link>

            <Link href="/products" className="btn-main">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
