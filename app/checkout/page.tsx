'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/app/context/CartContext'
import products from '@/data/products.json'

// Outside the page component: inside, every key press rebuilds the box and drops the cursor
const FormInput = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  error,
  required = true,
  onChange,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  value: string
  error?: string
  required?: boolean
  onChange: React.ChangeEventHandler<HTMLInputElement>
}) => (
  <div className="field">
    <label className="up">
      {label} {required && '*'}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder} className={`${error ? 'bad' : ''}`} />
    {error && (
      <p className="err">
        ✗ {error}
      </p>
    )}
  </div>
)

export default function CheckoutPage() {
  const router = useRouter()
  const { items, loaded, clearCart } = useCart()

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + tax + shipping

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!loaded) return <main className="shop" aria-busy="true" style={{ minHeight: '70vh' }} />

  if (items.length === 0) {
    return (
      <main className="shop">
        <section className="empty">
          <div className="wrap">
            <h1>
              Checkout
            </h1>
            <p>
              Your cart is empty. Add items to continue.
            </p>
            <Link href="/products" className="btn-main">
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    )
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.firstName.trim()) newErrors.firstName = 'First name required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name required'
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required'
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Valid phone required'
    if (!formData.address.trim()) newErrors.address = 'Address required'
    if (!formData.city.trim()) newErrors.city = 'City required'
    if (!formData.state.trim()) newErrors.state = 'State required'
    if (!/^\d{5}$/.test(formData.zipCode)) newErrors.zipCode = 'Valid ZIP required'
    if (!formData.cardName.trim()) newErrors.cardName = 'Cardholder name required'
    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Valid card number required'
    if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) newErrors.cardExpiry = 'Format MM/YY'
    if (!/^\d{3,4}$/.test(formData.cardCvc)) newErrors.cardCvc = 'Valid CVC required'
    return newErrors
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    sessionStorage.setItem('lastOrder', JSON.stringify({
      items: items.map((item) => ({
        id: item.productId,
        name: item.name,
        category: products.find((p) => p.id === item.productId)?.category ?? '',
        price: item.price,
        quantity: item.quantity,
      })),
      total: subtotal,
    }))
    clearCart()
    router.push('/confirmation')
  }

  return (
    <main className="shop">
      {/* Header */}
      <section className="crumb">
        <div className="wrap">
          <Link href="/cart" className="back">
            ← Back to Cart
          </Link>
        </div>
      </section>

      {/* Checkout Form */}
      <section className="pay">
        <div className="wrap">
          <h1>
            Checkout
          </h1>

          <form onSubmit={handleSubmit} className="two-col-responsive">
            {/* Form Fields */}
            <div>
              {/* Billing Address */}
              <fieldset className="box">
                <legend className="up">
                  Billing Address
                </legend>

                <div className="two">
                  <FormInput
                    onChange={handleChange}
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    error={errors.firstName}
                    placeholder="John"
                  />
                  <FormInput
                    onChange={handleChange}
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    error={errors.lastName}
                    placeholder="Doe"
                  />
                </div>

                <FormInput
                  onChange={handleChange}
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  error={errors.email}
                  placeholder="john@example.com"
                />

                <FormInput
                  onChange={handleChange}
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  error={errors.phone}
                  placeholder="(555) 123-4567"
                />

                <FormInput
                  onChange={handleChange}
                  label="Address"
                  name="address"
                  value={formData.address}
                  error={errors.address}
                  placeholder="123 Main St"
                />

                <div className="three">
                  <FormInput
                    onChange={handleChange}
                    label="City"
                    name="city"
                    value={formData.city}
                    error={errors.city}
                    placeholder="Seattle"
                  />
                  <FormInput
                    onChange={handleChange}
                    label="State"
                    name="state"
                    value={formData.state}
                    error={errors.state}
                    placeholder="WA"
                  />
                  <FormInput
                    onChange={handleChange}
                    label="ZIP"
                    name="zipCode"
                    value={formData.zipCode}
                    error={errors.zipCode}
                    placeholder="98101"
                  />
                </div>
              </fieldset>

              {/* Payment */}
              <fieldset className="box">
                <legend className="up">
                  Payment Information
                </legend>

                <FormInput
                  onChange={handleChange}
                  label="Cardholder Name"
                  name="cardName"
                  value={formData.cardName}
                  error={errors.cardName}
                  placeholder="John Doe"
                />

                <FormInput
                  onChange={handleChange}
                  label="Card Number"
                  name="cardNumber"
                  value={formData.cardNumber}
                  error={errors.cardNumber}
                  placeholder="1234 5678 9012 3456"
                />

                <div className="two">
                  <FormInput
                    onChange={handleChange}
                    label="Expiry (MM/YY)"
                    name="cardExpiry"
                    value={formData.cardExpiry}
                    error={errors.cardExpiry}
                    placeholder="12/25"
                  />
                  <FormInput
                    onChange={handleChange}
                    label="CVC"
                    name="cardCvc"
                    type="text"
                    value={formData.cardCvc}
                    error={errors.cardCvc}
                    placeholder="123"
                  />
                </div>
              </fieldset>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="order-summary-sidebar summary">
              <h2 className="up">
                Order Summary
              </h2>

              {/* Items */}
              <div className="sums">
                {items.slice(0, 3).map((item) => (
                  <div key={item.productId} className="row">
                    <span>
                      {item.name} <span>×{item.quantity}</span>
                    </span>
                    <span>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                {items.length > 3 && (
                  <div className="more-items">
                    +{items.length - 3} more item{items.length - 3 !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="sums">
                <div className="row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="row">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="row">
                  <span>Shipping</span>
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

              {/* Submit Button */}
              <button type="submit" disabled={isSubmitting} className="btn-main">
                {isSubmitting ? 'Processing...' : 'Place Order'}
              </button>
            </aside>
          </form>
        </div>
      </section>
    </main>
  )
}
