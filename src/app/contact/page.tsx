import { Metadata } from 'next'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez AnisAuto par WhatsApp, téléphone ou email. Réponse rapide garantie.',
}

export default function ContactPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+33 6 12 34 56 78'
  const email = process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'
  const city = process.env.NEXT_PUBLIC_CITY || 'Paris'

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Réponse rapide, disponible 7j/7',
      action: 'Envoyer un message',
      href: `https://wa.me/${whatsappNumber}`,
      color: 'bg-[#25D366]',
      external: true,
    },
    {
      icon: Phone,
      title: 'Téléphone',
      description: phoneNumber,
      action: 'Appeler maintenant',
      href: `tel:${phoneNumber.replace(/\s/g, '')}`,
      color: 'bg-primary-600',
      external: false,
    },
    {
      icon: Mail,
      title: 'Email',
      description: email,
      action: 'Envoyer un email',
      href: `mailto:${email}`,
      color: 'bg-dark-700',
      external: false,
    },
  ]

  return (
    <div className="bg-dark-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="font-display text-4xl font-bold text-dark-900">
            Contactez-nous
          </h1>
          <p className="mt-4 text-lg text-dark-500 max-w-2xl mx-auto">
            Une question sur un véhicule ? Besoin d'informations ? 
            Contactez-nous par le moyen qui vous convient le mieux.
          </p>
        </div>
      </div>

      {/* Contact methods */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method) => (
            <div
              key={method.title}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-16 h-16 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <method.icon className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-semibold text-xl text-dark-900 mb-2">
                {method.title}
              </h2>
              <p className="text-dark-500 mb-6">{method.description}</p>
              <Button asChild className="w-full">
                <a
                  href={method.href}
                  target={method.external ? '_blank' : undefined}
                  rel={method.external ? 'noopener noreferrer' : undefined}
                >
                  {method.action}
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* Location */}
        <div className="mt-12 bg-white rounded-2xl p-8 text-center">
          <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h2 className="font-semibold text-xl text-dark-900 mb-2">
            Notre localisation
          </h2>
          <p className="text-dark-500">{city}</p>
        </div>

        {/* Response time */}
        <div className="mt-8 bg-primary-50 rounded-2xl p-6 flex items-center gap-4">
          <Clock className="w-10 h-10 text-primary-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-dark-900">Réponse rapide</h3>
            <p className="text-dark-600 text-sm">
              Nous répondons généralement dans l'heure sur WhatsApp et sous 24h par email.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

