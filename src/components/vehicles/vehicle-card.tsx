'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Gauge, Fuel, Calendar } from 'lucide-react'
import { formatPrice, formatMileage, FUEL_LABELS, TRANSMISSION_LABELS } from '@/lib/utils'

interface VehicleImage {
  id: string
  url: string
  thumbnail: string | null
}

interface Vehicle {
  id: string
  slug: string
  title: string
  price: number
  negotiable: boolean
  brand: string
  model: string
  year: number
  mileage: number
  fuel: string
  transmission: string
  city: string
  images: VehicleImage[]
}

interface VehicleCardProps {
  vehicle: Vehicle
  index?: number
}

export function VehicleCard({ vehicle, index = 0 }: VehicleCardProps) {
  const mainImage = vehicle.images[0]
  const imageUrl = mainImage?.thumbnail || mainImage?.url || '/placeholder-car.jpg'

  return (
    <Link
      href={`/vehicules/${vehicle.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-100">
        <Image
          src={imageUrl}
          alt={vehicle.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {vehicle.negotiable && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Négociable
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title & Price */}
        <div className="mb-3">
          <h3 className="font-semibold text-dark-900 group-hover:text-primary-600 transition-colors line-clamp-1">
            {vehicle.title}
          </h3>
          <p className="text-xl font-bold text-primary-600 mt-1">
            {formatPrice(vehicle.price)}
          </p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 text-sm text-dark-500">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-dark-400" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-dark-400" />
            <span>{formatMileage(vehicle.mileage)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-4 h-4 text-dark-400" />
            <span>{FUEL_LABELS[vehicle.fuel] || vehicle.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-dark-400" />
            <span className="truncate">{vehicle.city}</span>
          </div>
        </div>

        {/* Transmission badge */}
        <div className="mt-3 pt-3 border-t border-dark-100">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-dark-50 text-dark-600 text-xs font-medium">
            {TRANSMISSION_LABELS[vehicle.transmission] || vehicle.transmission}
          </span>
        </div>
      </div>
    </Link>
  )
}

