import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité et protection des données personnelles sur AnisAuto.',
}

export default function ConfidentialitePage() {
  return (
    <div className="bg-dark-50 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-8">
          <h1 className="font-display text-3xl font-bold text-dark-900 mb-8">
            Politique de confidentialité
          </h1>

          <div className="prose prose-dark max-w-none">
            <p className="text-dark-500 mb-6">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
            </p>

            <h2>Collecte des données</h2>
            <p>
              Nous collectons les données suivantes lorsque vous utilisez notre site :
            </p>
            <ul>
              <li>Nom et prénom (formulaire de contact)</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone (optionnel)</li>
              <li>Message de contact</li>
            </ul>

            <h2>Utilisation des données</h2>
            <p>Vos données sont utilisées pour :</p>
            <ul>
              <li>Répondre à vos demandes de contact</li>
              <li>Vous informer sur les véhicules disponibles</li>
              <li>Améliorer nos services</li>
            </ul>

            <h2>Conservation des données</h2>
            <p>
              Vos données personnelles sont conservées pendant une durée de 3 ans après votre dernier contact, 
              conformément à la réglementation en vigueur.
            </p>

            <h2>Partage des données</h2>
            <p>
              Nous ne partageons pas vos données personnelles avec des tiers, 
              sauf obligation légale ou avec votre consentement explicite.
            </p>

            <h2>Cookies</h2>
            <p>
              Ce site utilise des cookies techniques nécessaires à son fonctionnement. 
              Aucun cookie publicitaire ou de tracking n'est utilisé.
            </p>

            <h2>Vos droits</h2>
            <p>Conformément au RGPD, vous disposez des droits suivants :</p>
            <ul>
              <li>Droit d'accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d'opposition</li>
            </ul>
            <p>
              Pour exercer ces droits, contactez-nous à :{' '}
              <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'}`} className="text-primary-600 hover:underline">
                {process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

