'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Car, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Véhicules', href: '/vehicules' },
  { name: 'À propos', href: '/a-propos' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+33 6 12 34 56 78'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-dark-100">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Navigation principale">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center group-hover:bg-primary-700 transition-colors">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-dark-900">
              Anis<span className="text-primary-600">Auto</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-dark-600 hover:text-primary-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <Button variant="ghost" size="sm" asChild>
              <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
                <Phone className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">{phoneNumber}</span>
              </a>
            </Button>
            <Button variant="whatsapp" size="sm" asChild>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-dark-600 hover:text-dark-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-dark-100 py-4 animate-in">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-dark-600 hover:text-primary-600 hover:bg-dark-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-dark-100 flex flex-col gap-2">
              <Button variant="outline" asChild>
                <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
                  <Phone className="w-4 h-4" />
                  {phoneNumber}
                </a>
              </Button>
              <Button variant="whatsapp" asChild>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

