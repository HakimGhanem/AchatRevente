import Link from 'next/link'
import { Car, Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

const navigation = {
  main: [
    { name: 'Accueil', href: '/' },
    { name: 'Véhicules', href: '/vehicules' },
    { name: 'À propos', href: '/a-propos' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Mentions légales', href: '/mentions-legales' },
    { name: 'Politique de confidentialité', href: '/confidentialite' },
    { name: 'CGU', href: '/cgu' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+33 6 12 34 56 78'
  const email = process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'
  const city = process.env.NEXT_PUBLIC_CITY || 'Paris'
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'

  return (
    <footer className="bg-dark-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-xl font-bold">
                Anis<span className="text-primary-400">Auto</span>
              </span>
            </Link>
            <p className="mt-4 text-dark-400 text-sm leading-relaxed">
              Véhicules sélectionnés, informations transparentes, contact direct.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-dark-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-dark-300 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-dark-400 mb-4">
              Informations légales
            </h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-dark-300 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-dark-400 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  {phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-dark-300 hover:text-[#25D366] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  {email}
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2 text-dark-300 text-sm">
                  <MapPin className="w-4 h-4" />
                  {city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-dark-700">
          <p className="text-center text-dark-400 text-sm">
            © {currentYear} AnisAuto. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}

