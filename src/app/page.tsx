import Link from 'next/link'
import { ArrowRight, MessageCircle, Clock, CheckCircle, Sparkles, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VehicleCard } from '@/components/vehicles/vehicle-card'
import { prisma } from '@/lib/prisma'

async function getLatestVehicles() {
  return prisma.vehicle.findMany({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    take: 8,
    include: {
      images: {
        orderBy: { position: 'asc' },
        take: 1,
      },
    },
  })
}

export default async function HomePage() {
  const vehicles = await getLatestVehicles()
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'

  return (
    <>
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-900 tracking-tight">
              Anis<span className="text-primary-600">Auto</span>
              <span className="block mt-2 text-3xl sm:text-4xl lg:text-5xl text-dark-700">
                Trouvez votre prochain véhicule
              </span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-dark-600 leading-relaxed">
              Annonces simples, infos claires, contact direct.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link href="/vehicules">
                  Voir les véhicules
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="whatsapp" size="xl" asChild>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Me contacter
                </a>
              </Button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: Clock, label: 'Annonces à jour', color: 'text-primary-600' },
              { icon: Zap, label: 'Réponse rapide', color: 'text-accent' },
              { icon: CheckCircle, label: 'Véhicules sélectionnés', color: 'text-primary-600' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-sm"
              >
                <item.icon className={`w-6 h-6 ${item.color}`} />
                <span className="font-medium text-dark-800">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest vehicles */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark-900">
                Derniers véhicules disponibles
              </h2>
              <p className="mt-2 text-dark-500">
                Découvrez nos annonces les plus récentes
              </p>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex">
              <Link href="/vehicules">
                Tout voir
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {vehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {vehicles.map((vehicle, index) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-dark-50 rounded-2xl">
              <p className="text-dark-500">Aucun véhicule disponible pour le moment.</p>
              <p className="text-dark-400 text-sm mt-2">Revenez bientôt !</p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" asChild>
              <Link href="/vehicules">
                Voir tous les véhicules
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why AnisAuto */}
      <section className="py-16 lg:py-24 bg-dark-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark-900">
              Pourquoi AnisAuto ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Gain de temps',
                description: 'Des annonces lisibles, photos propres, infos essentielles. Pas de perte de temps.',
              },
              {
                icon: MessageCircle,
                title: 'Contact direct',
                description: 'WhatsApp, téléphone ou email : contactez-nous en un clic, sans formulaire compliqué.',
              },
              {
                icon: Shield,
                title: 'Transparence',
                description: 'Prix, kilométrage, année, localisation — toutes les infos sont visibles.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-xl text-dark-900 mb-3">{item.title}</h3>
                <p className="text-dark-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
            Vous avez repéré un véhicule ?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Écrivez-nous sur WhatsApp en 1 clic
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="whatsapp"
              size="xl"
              className="bg-white text-[#25D366] hover:bg-white/90"
              asChild
            >
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                Contacter sur WhatsApp
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/vehicules">
                Voir les annonces
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

