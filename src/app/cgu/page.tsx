import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Conditions générales d\'utilisation',
  description: 'Conditions générales d\'utilisation du site AnisAuto.',
}

export default function CGUPage() {
  return (
    <div className="bg-dark-50 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl p-8">
          <h1 className="font-display text-3xl font-bold text-dark-900 mb-8">
            Conditions générales d'utilisation
          </h1>

          <div className="prose prose-dark max-w-none">
            <p className="text-dark-500 mb-6">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
            </p>

            <h2>Objet</h2>
            <p>
              Les présentes Conditions Générales d'Utilisation (CGU) régissent l'utilisation du site AnisAuto, 
              accessible à l'adresse {process.env.NEXT_PUBLIC_SITE_URL || 'anisauto.fr'}.
            </p>

            <h2>Acceptation des CGU</h2>
            <p>
              L'utilisation du site implique l'acceptation pleine et entière des présentes CGU. 
              Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser le site.
            </p>

            <h2>Services proposés</h2>
            <p>
              AnisAuto propose des annonces de véhicules d'occasion. 
              Le site permet aux visiteurs de :
            </p>
            <ul>
              <li>Consulter les véhicules disponibles</li>
              <li>Contacter le vendeur par WhatsApp, téléphone ou email</li>
              <li>Soumettre un formulaire de contact</li>
            </ul>

            <h2>Annonces</h2>
            <p>
              Les informations présentées sur les annonces (prix, kilométrage, caractéristiques) 
              sont données à titre indicatif et peuvent être modifiées sans préavis. 
              Nous nous efforçons de maintenir les informations à jour et exactes.
            </p>

            <h2>Responsabilité</h2>
            <p>
              AnisAuto ne saurait être tenu responsable des dommages directs ou indirects 
              résultant de l'utilisation du site ou de l'impossibilité d'y accéder.
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              Tous les éléments du site (textes, images, logos, etc.) sont protégés par les droits 
              de propriété intellectuelle. Toute reproduction est interdite sans autorisation.
            </p>

            <h2>Modification des CGU</h2>
            <p>
              Nous nous réservons le droit de modifier les présentes CGU à tout moment. 
              Les modifications entrent en vigueur dès leur publication sur le site.
            </p>

            <h2>Droit applicable</h2>
            <p>
              Les présentes CGU sont soumises au droit français. 
              En cas de litige, les tribunaux français seront seuls compétents.
            </p>

            <h2>Contact</h2>
            <p>
              Pour toute question concernant ces CGU, contactez-nous à :{' '}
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

