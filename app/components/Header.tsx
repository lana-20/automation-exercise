'use client'

import Link from 'next/link'
import { useCart } from '@/app/context/CartContext'

export default function Header() {
  const { itemCount } = useCart()

  return (
    <header className="top">
      <div className="bar">
        {/* Logo/Brand */}
        <Link href="/" className="brand">
          <div>
            ae
          </div>
        </Link>

        {/* Spacer */}
        <div className="gap" />

        {/* Navigation Links */}
        <nav>
          <Link href="/products">
            Products
          </Link>
        </nav>

        {/* Cart Button */}
        <Link href="/cart" className="cart-link">
          <span>🛒</span>
          <span>Cart</span>
          {itemCount > 0 && (
            <span className="count">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
