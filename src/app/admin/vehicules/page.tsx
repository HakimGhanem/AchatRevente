import Link from 'next/link'
import Image from 'next/image'
import { Plus, Edit, Eye } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'
import { formatPrice, STATUS_LABELS } from '@/lib/utils'

async function getVehicles() {
  return prisma.vehicle.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      images: {
        orderBy: { position: 'asc' },
        take: 1,
      },
    },
  })
}

const statusColors: Record<string, string> = {
  draft: 'bg-dark-100 text-dark-600',
  published: 'bg-primary-100 text-primary-700',
  archived: 'bg-dark-200 text-dark-500',
  sold: 'bg-accent/10 text-accent-dark',
}

export default async function AdminVehiculesPage() {
  const vehicles = await getVehicles()

  return (
    <div className="min-h-screen bg-dark-50">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-dark-900">
                Véhicules
              </h1>
              <p className="text-dark-500 mt-1">{vehicles.length} véhicule(s)</p>
            </div>
            <Button asChild>
              <Link href="/admin/vehicules/nouveau">
                <Plus className="w-4 h-4" />
                Nouvelle annonce
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {vehicles.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="divide-y divide-dark-100">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="p-4 flex items-center gap-4 hover:bg-dark-50 transition-colors">
                  {/* Image */}
                  <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-dark-100 flex-shrink-0">
                    <Image
                      src={vehicle.images[0]?.thumbnail || vehicle.images[0]?.url || '/placeholder-car.jpg'}
                      alt={vehicle.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-dark-900 truncate">{vehicle.title}</h3>
                    <p className="text-sm text-dark-500">{formatPrice(vehicle.price)}</p>
                  </div>

                  {/* Status */}
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[vehicle.status] || statusColors.draft}`}>
                    {STATUS_LABELS[vehicle.status] || vehicle.status}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {vehicle.status === 'published' && (
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/vehicules/${vehicle.slug}`} target="_blank">
                          <Eye className="w-4 h-4" />
                        </Link>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/vehicules/${vehicle.id}`}>
                        <Edit className="w-4 h-4" />
                        Modifier
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl">
            <p className="text-dark-500 mb-4">Aucun véhicule pour le moment</p>
            <Button asChild>
              <Link href="/admin/vehicules/nouveau">
                <Plus className="w-4 h-4" />
                Créer une annonce
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

