'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <main className="shop">
      {/* Hero Section */}
      <section className="hero">
        <div className="wrap">
          <h1>
            automation-exercise
          </h1>
          <p className="lede">
            A production-grade e-commerce testing platform designed for automation engineers and agentic systems.
            Real checkout flows, comprehensive form validation, and the friction of modern commerce. Built for traditional automation and multi-agent testing orchestration.
          </p>
          <Link href="/products" className="btn-primary">
            Explore Products
          </Link>
        </div>
      </section>

      {/* Overview Section */}
      <section className="band">
        <div className="wrap">
          <div className="two-col-responsive split">
            <div>
              <span className="eyebrow up">
                <span className="dot"></span>
                Overview
              </span>
              <h2>
                Built for Testing
              </h2>
            </div>
            <div>
              <p>
                <span className="em">automation-exercise</span> replaces legacy testing sandboxes with a complete, production-grade e-commerce platform.
                Twelve products across four categories. Real shopping cart. Real form validation. Real checkout flow. Perfect for both traditional automation and agentic testing frameworks.
              </p>
              <p>
                Every interaction is authentic. Every validation is thorough. Every edge case is present. Designed to support multi-agent orchestration and autonomous test execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <div className="wrap">
          <span className="eyebrow up">
            <span className="dot"></span>
            Features
          </span>
          <h2>
            What's Included
          </h2>

          <div className="trio">
            {[
              { num: '12', label: 'Products', desc: 'Diverse catalog across Electronics, Apparel, Home, and Books with real pricing and stock limits.' },
              { num: '4', label: 'Categories', desc: 'Clean taxonomy with filtering, searching, and sorting capabilities built in.' },
              { num: '∞', label: 'Test Cases', desc: 'Complete checkout flow with validation, cart calculations, and edge case handling.' }
            ].map((item, i) => (
              <div key={i} className="feature">
                <div className="num">
                  {item.num}
                </div>
                <h3>
                  {item.label}
                </h3>
                <p>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <div className="wrap">
          <span className="eyebrow up">
            <span className="dot"></span>
            Sample
          </span>
          <h2>
            Featured Products
          </h2>

          <div className="grid-responsive goods">
            {[
              { id: 'prod_001', icon: '💻', name: 'Wireless Headphones Pro', price: '$79.99' },
              { id: 'prod_002', icon: '👕', name: 'Premium T-Shirt', price: '$24.99' },
              { id: 'prod_007', icon: '🏠', name: 'Coffee Maker Deluxe', price: '$89.99' }
            ].map((product, i) => (
              <Link key={i} href={`/products/${product.id}`} className="good">
                <div className="card">
                  <div className="pic">
                    {product.icon}
                  </div>
                  <h3>
                    {product.name}
                  </h3>
                  <div className="price">
                    {product.price}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="more">
            <Link href="/products" className="btn-main">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* The Flow */}
      <section className="flow">
        <div className="wrap">
          <div className="words">
            <span className="eyebrow up">
              <span className="dot"></span>
              Experience
            </span>
            <h2>The Complete Journey</h2>
            <p>
              Search for products by name. Filter by category. Sort by price. Add items to your cart.
            </p>
            <p>
              Review your order. Proceed to checkout. Fill out the form with validation. Submit your order.
            </p>
            <p>
              Receive order confirmation with summary. Everything you'd expect from a production e-commerce system.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="ready">
        <div className="wrap">
          <h2>
            Ready to Test
          </h2>
          <p>
            Explore a complete e-commerce platform designed for automation testing professionals.
          </p>
          <Link href="/products" className="btn-main">
            Start Exploring
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="foot">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h4 className="up">
                Testing
              </h4>
              <ul>
                <li>
                  <a href="/products">
                    Products
                  </a>
                </li>
                <li>
                  <a href="/cart">
                    Cart
                  </a>
                </li>
                <li>
                  <a href="/checkout">
                    Checkout
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="up">
                About
              </h4>
              <p>
                A professional e-commerce testing platform built for automation engineers.
              </p>
              <p>
                Optimized for agentic testing & multi-agent automation.
              </p>
            </div>
            <div>
              <h4 className="up">
                Build
              </h4>
              <p>
                Next.js 16 · TypeScript · React · Inline CSS
              </p>
              <p>
                WCAG 2.1 AA/AAA Compliant
              </p>
            </div>
          </div>

          <div className="base">
            <p>
              © 2026 automation-exercise
            </p>
            <p>
              Production-grade e-commerce sandbox for automation & agentic testing.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
