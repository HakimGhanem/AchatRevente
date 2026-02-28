import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-display text-6xl font-bold text-primary-600 mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-dark-900 mb-3">
          Page non trouvée
        </h2>
        <p className="text-dark-500 mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">
              <Home className="w-4 h-4" />
              Accueil
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/vehicules">
              Voir les véhicules
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

