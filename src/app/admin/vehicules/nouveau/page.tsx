'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Loader2, Upload, X, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FUEL_OPTIONS = [
  { value: 'essence', label: 'Essence' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'hybride', label: 'Hybride' },
  { value: 'electrique', label: 'Électrique' },
  { value: 'autre', label: 'Autre' },
]

const TRANSMISSION_OPTIONS = [
  { value: 'manuelle', label: 'Manuelle' },
  { value: 'automatique', label: 'Automatique' },
]

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'published', label: 'Publié' },
]

// Common brands for quick selection
const BRANDS = [
  'Peugeot', 'Renault', 'Citroën', 'Volkswagen', 'BMW', 'Mercedes', 'Audi',
  'Toyota', 'Ford', 'Opel', 'Fiat', 'Nissan', 'Hyundai', 'Kia', 'Dacia', 'Seat', 'Skoda'
]

export default function NouveauVehiculePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [imageUrls, setImageUrls] = useState<string[]>([''])
  
  const [form, setForm] = useState({
    brand: '',
    model: '',
    trim: '',
    year: new Date().getFullYear(),
    price: '',
    negotiable: false,
    mileage: '',
    fuel: 'essence',
    transmission: 'manuelle',
    power: '',
    city: '',
    postalCode: '',
    description: '',
    status: 'published',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const addImageUrl = () => {
    setImageUrls(prev => [...prev, ''])
  }

  const removeImageUrl = (index: number) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index))
  }

  const updateImageUrl = (index: number, value: string) => {
    setImageUrls(prev => prev.map((url, i) => i === index ? value : url))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Filter out empty image URLs
      const validImages = imageUrls.filter(url => url.trim() !== '')

      const res = await fetch('/api/admin/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: parseInt(form.price),
          mileage: parseInt(form.mileage),
          year: parseInt(form.year.toString()),
          power: form.power ? parseInt(form.power) : null,
          imageUrls: validImages,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Erreur lors de la création')
        return
      }

      router.push('/admin/vehicules')
      router.refresh()
    } catch (err) {
      setError('Erreur lors de la création')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-50">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/admin/vehicules"
            className="inline-flex items-center gap-2 text-dark-500 hover:text-dark-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>
          <h1 className="font-display text-2xl font-bold text-dark-900">
            Nouvelle annonce
          </h1>
          <p className="text-dark-500 mt-1">Ajoutez rapidement un nouveau véhicule</p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Informations principales */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">Informations principales</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Brand */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Marque *
                </label>
                <select
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="">Sélectionner...</option>
                  {BRANDS.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                  <option value="autre">Autre</option>
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Modèle *
                </label>
                <input
                  type="text"
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  required
                  placeholder="ex: 308, Golf, Clio..."
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Trim */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Finition
                </label>
                <input
                  type="text"
                  name="trim"
                  value={form.trim}
                  onChange={handleChange}
                  placeholder="ex: GT Line, Allure..."
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Année *
                </label>
                <input
                  type="number"
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  required
                  min={1990}
                  max={new Date().getFullYear() + 1}
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Prix et kilométrage */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">Prix et kilométrage</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Prix (€) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min={0}
                  placeholder="15000"
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Mileage */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Kilométrage *
                </label>
                <input
                  type="number"
                  name="mileage"
                  value={form.mileage}
                  onChange={handleChange}
                  required
                  min={0}
                  placeholder="50000"
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Negotiable */}
              <div className="sm:col-span-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="negotiable"
                    checked={form.negotiable}
                    onChange={handleChange}
                    className="w-5 h-5 rounded border-dark-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-dark-700">Prix négociable</span>
                </label>
              </div>
            </div>
          </div>

          {/* Caractéristiques */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">Caractéristiques</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Fuel */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Énergie *
                </label>
                <select
                  name="fuel"
                  value={form.fuel}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  {FUEL_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Transmission */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Boîte *
                </label>
                <select
                  name="transmission"
                  value={form.transmission}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  {TRANSMISSION_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Power */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Puissance (ch)
                </label>
                <input
                  type="number"
                  name="power"
                  value={form.power}
                  onChange={handleChange}
                  min={0}
                  placeholder="130"
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">Localisation</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* City */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Ville *
                </label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  placeholder="Paris"
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Postal Code */}
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Code postal
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  placeholder="75001"
                  className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">
              <ImageIcon className="w-5 h-5 inline mr-2" />
              Photos (URLs)
            </h2>
            <p className="text-dark-500 text-sm mb-4">
              Ajoutez les URLs des images du véhicule (hébergées sur Imgur, Google Drive, etc.)
            </p>
            
            <div className="space-y-3">
              {imageUrls.map((url, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateImageUrl(index, e.target.value)}
                    placeholder="https://exemple.com/image.jpg"
                    className="flex-1 px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                  {imageUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImageUrl(index)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={addImageUrl}>
                <Upload className="w-4 h-4" />
                Ajouter une image
              </Button>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark-900 mb-4">Description</h2>
            
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Décrivez le véhicule : équipements, état, historique..."
              className="w-full px-4 py-3 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Status & Submit */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">
                  Statut
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="px-4 py-2 border border-dark-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  {STATUS_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-3">
                <Button type="button" variant="outline" asChild>
                  <Link href="/admin/vehicules">Annuler</Link>
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Création...
                    </>
                  ) : (
                    'Créer l\'annonce'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

