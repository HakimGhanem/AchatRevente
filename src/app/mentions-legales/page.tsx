import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site AnisAuto.',
}

export default function MentionsLegalesPage() {
  return (
    <div className="bg-dark-50 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-8">
          <h1 className="font-display text-3xl font-bold text-dark-900 mb-8">
            Mentions légales
          </h1>

          <div className="prose prose-dark max-w-none">
            <h2>Éditeur du site</h2>
            <p>
              Le site AnisAuto est édité par :<br />
              AnisAuto<br />
              {process.env.NEXT_PUBLIC_CITY || 'Paris'}, France
            </p>

            <h2>Contact</h2>
            <p>
              Email : {process.env.NEXT_PUBLIC_EMAIL || 'contact@anisauto.fr'}<br />
              Téléphone : {process.env.NEXT_PUBLIC_PHONE_NUMBER || '+33 6 12 34 56 78'}
            </p>

            <h2>Hébergement</h2>
            <p>
              Ce site est hébergé par Vercel Inc.<br />
              440 N Barranca Ave #4133<br />
              Covina, CA 91723, États-Unis
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (textes, images, vidéos) est protégé par le droit d'auteur. 
              Toute reproduction, même partielle, est interdite sans autorisation préalable.
            </p>

            <h2>Données personnelles</h2>
            <p>
              Conformément à la loi « Informatique et Libertés » et au RGPD, vous disposez d'un droit d'accès, 
              de rectification et de suppression de vos données personnelles. 
              Pour exercer ce droit, contactez-nous par email.
            </p>
            <p>
              Pour plus d'informations, consultez notre{' '}
              <a href="/confidentialite" className="text-primary-600 hover:underline">
                politique de confidentialité
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

