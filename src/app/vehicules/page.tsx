import { Suspense } from 'react'
import { Metadata } from 'next'
import { Search, SlidersHorizontal } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { VehicleCard } from '@/components/vehicles/vehicle-card'

export const metadata: Metadata = {
  title: 'Tous nos véhicules',
  description: 'Découvrez tous nos véhicules disponibles. Filtrez par prix, année, kilométrage, énergie et plus.',
}

async function getVehicles() {
  return prisma.vehicle.findMany({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    include: {
      images: {
        orderBy: { position: 'asc' },
        take: 1,
      },
    },
  })
}

export default async function VehiculesPage() {
  const vehicles = await getVehicles()

  return (
    <div className="bg-dark-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display text-3xl font-bold text-dark-900">
            Nos véhicules
          </h1>
          <p className="mt-2 text-dark-500">
            {vehicles.length} véhicule{vehicles.length > 1 ? 's' : ''} disponible{vehicles.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {vehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {vehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl">
            <Search className="w-12 h-12 text-dark-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-dark-900 mb-2">
              Aucun véhicule disponible
            </h2>
            <p className="text-dark-500">
              Revenez bientôt pour découvrir nos nouvelles annonces !
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

