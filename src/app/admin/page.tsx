import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Car, Users, BarChart3, Plus } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'

async function getStats() {
  const [vehiclesCount, leadsCount, publishedCount] = await Promise.all([
    prisma.vehicle.count(),
    prisma.lead.count({ where: { status: 'new' } }),
    prisma.vehicle.count({ where: { status: 'published' } }),
  ])

  return { vehiclesCount, leadsCount, publishedCount }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    {
      title: 'Véhicules',
      value: stats.vehiclesCount,
      subtitle: `${stats.publishedCount} publiés`,
      icon: Car,
      href: '/admin/vehicules',
      color: 'bg-primary-100 text-primary-600',
    },
    {
      title: 'Nouveaux leads',
      value: stats.leadsCount,
      subtitle: 'À traiter',
      icon: Users,
      href: '/admin/leads',
      color: 'bg-accent/10 text-accent',
    },
  ]

  return (
    <div className="min-h-screen bg-dark-50">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-dark-900">
                Dashboard Admin
              </h1>
              <p className="text-dark-500 mt-1">Bienvenue sur votre espace d'administration</p>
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

      {/* Stats */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-dark-500 text-sm">{card.title}</p>
                  <p className="text-3xl font-bold text-dark-900 mt-1">{card.value}</p>
                  <p className="text-dark-400 text-sm mt-1">{card.subtitle}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                  <card.icon className="w-6 h-6" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick links */}
        <div className="mt-8 bg-white rounded-2xl p-6">
          <h2 className="font-semibold text-dark-900 mb-4">Actions rapides</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/admin/vehicules">Gérer les véhicules</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/leads">Voir les leads</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/" target="_blank">Voir le site</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

