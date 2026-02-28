import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Users, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Découvrez AnisAuto, votre partenaire de confiance pour l\'achat de véhicules d\'occasion.',
}

export default function AProposPage() {
  const values = [
    {
      icon: Shield,
      title: 'Transparence',
      description: 'Toutes les informations sont visibles : prix, kilométrage, historique. Pas de mauvaise surprise.',
    },
    {
      icon: Zap,
      title: 'Réactivité',
      description: 'Réponse rapide sur WhatsApp, disponibilité pour les visites, processus simplifié.',
    },
    {
      icon: Users,
      title: 'Accompagnement',
      description: 'Nous vous guidons de la sélection jusqu\'à la finalisation de l\'achat.',
    },
  ]

  return (
    <div className="bg-dark-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="font-display text-4xl font-bold text-dark-900">
            À propos d'AnisAuto
          </h1>
          <p className="mt-4 text-lg text-dark-500 max-w-2xl mx-auto">
            Des véhicules sélectionnés, des informations claires, un contact direct.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-8 mb-12">
          <h2 className="font-display text-2xl font-bold text-dark-900 mb-4">
            Notre mission
          </h2>
          <p className="text-dark-600 leading-relaxed mb-4">
            Chez AnisAuto, nous croyons que l'achat d'un véhicule d'occasion devrait être simple et transparent. 
            Fini les annonces floues, les prix cachés et les vendeurs injoignables.
          </p>
          <p className="text-dark-600 leading-relaxed">
            Nous sélectionnons chaque véhicule avec soin et vous donnons toutes les informations 
            nécessaires pour prendre votre décision en toute confiance.
          </p>
        </div>

        {/* Values */}
        <h2 className="font-display text-2xl font-bold text-dark-900 mb-6 text-center">
          Nos valeurs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-white rounded-2xl p-6 text-center"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="font-semibold text-lg text-dark-900 mb-2">
                {value.title}
              </h3>
              <p className="text-dark-500 text-sm">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Why us */}
        <div className="bg-primary-600 rounded-2xl p-8 text-white text-center">
          <h2 className="font-display text-2xl font-bold mb-4">
            Pourquoi nous choisir ?
          </h2>
          <ul className="space-y-3 text-left max-w-md mx-auto mb-6">
            {[
              'Véhicules vérifiés et sélectionnés',
              'Prix transparents, pas de frais cachés',
              'Contact direct par WhatsApp',
              'Réponse rapide garantie',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary-200 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
            <Link href="/vehicules">Voir nos véhicules</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

