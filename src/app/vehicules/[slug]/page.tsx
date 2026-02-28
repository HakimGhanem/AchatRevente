import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Phone, MessageCircle, Mail, MapPin, Calendar, Gauge, Fuel, Settings, Shield } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'
import { formatPrice, formatMileage, FUEL_LABELS, TRANSMISSION_LABELS, getWhatsAppLink, getWhatsAppMessageForVehicle } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

async function getVehicle(slug: string) {
  return prisma.vehicle.findUnique({
    where: { slug, status: 'published' },
    include: {
      images: {
        orderBy: { position: 'asc' },
      },
    },
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = await getVehicle(params.slug)
  if (!vehicle) return { title: 'Véhicule non trouvé' }

  return {
    title: vehicle.metaTitle || vehicle.title,
    description: vehicle.metaDescription || `${vehicle.title} - ${formatPrice(vehicle.price)} - ${formatMileage(vehicle.mileage)} - ${vehicle.city}`,
  }
}

export default async function VehicleDetailPage({ params }: Props) {
  const vehicle = await getVehicle(params.slug)
  if (!vehicle) notFound()

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+33 6 12 34 56 78'
  const email = process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
  const vehicleUrl = `${siteUrl}/vehicules/${vehicle.slug}`
  const whatsappMessage = getWhatsAppMessageForVehicle(vehicle.title, vehicleUrl)
  const whatsappLink = getWhatsAppLink(whatsappNumber, whatsappMessage)

  const mainImage = vehicle.images[0]?.url || '/placeholder-car.jpg'

  const specs = [
    { icon: Calendar, label: 'Année', value: vehicle.year.toString() },
    { icon: Gauge, label: 'Kilométrage', value: formatMileage(vehicle.mileage) },
    { icon: Fuel, label: 'Énergie', value: FUEL_LABELS[vehicle.fuel] || vehicle.fuel },
    { icon: Settings, label: 'Boîte', value: TRANSMISSION_LABELS[vehicle.transmission] || vehicle.transmission },
    { icon: MapPin, label: 'Localisation', value: vehicle.city },
  ]

  if (vehicle.power) {
    specs.push({ icon: Shield, label: 'Puissance', value: `${vehicle.power} ch` })
  }

  return (
    <div className="bg-dark-50 min-h-screen">
      {/* Back link */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/vehicules"
            className="inline-flex items-center gap-2 text-dark-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux véhicules
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images */}
          <div className="lg:col-span-2">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-dark-100">
              <Image
                src={mainImage}
                alt={vehicle.title}
                fill
                className="object-cover"
                priority
              />
              {vehicle.negotiable && (
                <span className="absolute top-4 left-4 bg-accent text-white text-sm font-semibold px-3 py-1.5 rounded-full">
                  Prix négociable
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {vehicle.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 gap-2">
                {vehicle.images.slice(0, 6).map((image, index) => (
                  <div
                    key={image.id}
                    className="relative aspect-square rounded-lg overflow-hidden bg-dark-100"
                  >
                    <Image
                      src={image.thumbnail || image.url}
                      alt={`${vehicle.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="mt-8 bg-white rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-dark-900 mb-4">
                Description
              </h2>
              <div className="prose prose-dark max-w-none">
                <p className="text-dark-600 whitespace-pre-line">{vehicle.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              {/* Title & Price */}
              <h1 className="font-display text-2xl font-bold text-dark-900">
                {vehicle.title}
              </h1>
              <p className="text-3xl font-bold text-primary-600 mt-2">
                {formatPrice(vehicle.price)}
              </p>

              {/* Specs */}
              <div className="mt-6 space-y-3">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between py-2 border-b border-dark-100 last:border-0">
                    <span className="flex items-center gap-2 text-dark-500">
                      <spec.icon className="w-4 h-4" />
                      {spec.label}
                    </span>
                    <span className="font-medium text-dark-900">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Contact buttons */}
              <div className="mt-8 space-y-3">
                <Button variant="whatsapp" size="lg" className="w-full" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="w-full" asChild>
                  <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
                    <Phone className="w-5 h-5" />
                    Appeler
                  </a>
                </Button>
                <Button variant="ghost" size="lg" className="w-full" asChild>
                  <a href={`mailto:${email}?subject=Intéressé par ${vehicle.title}`}>
                    <Mail className="w-5 h-5" />
                    Email
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

