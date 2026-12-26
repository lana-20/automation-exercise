import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import { CartProvider } from './context/CartContext'

export const metadata: Metadata = {
  title: 'automation-exercise | E-commerce Testing Sandbox',
  description: 'Test e-commerce workflows with a fully functional testing sandbox for automation testing education.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
