import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatMileage(km: number): string {
  return new Intl.NumberFormat('fr-FR').format(km) + ' km'
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function generateSlug(brand: string, model: string, year: number): string {
  return `${brand}-${model}-${year}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function generateVehicleTitle(brand: string, model: string, trim: string | null, year: number): string {
  return `${brand} ${model}${trim ? ` ${trim}` : ''} – ${year}`
}

export function getWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '')
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`
}

export function getWhatsAppMessageForVehicle(title: string, url: string): string {
  return `Bonjour AnisAuto, je suis intéressé(e) par : ${title}.\nEst-ce qu'il est toujours disponible ?\nLien : ${url}`
}

export function getTelLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`
}

export function getMailtoLink(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function hashIP(ip: string): string {
  // Simple hash for privacy (in production, use proper hashing)
  let hash = 0
  for (let i = 0; i < ip.length; i++) {
    const char = ip.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return hash.toString(16)
}

export const FUEL_LABELS: Record<string, string> = {
  essence: 'Essence',
  diesel: 'Diesel',
  hybride: 'Hybride',
  electrique: 'Électrique',
  autre: 'Autre',
}

export const TRANSMISSION_LABELS: Record<string, string> = {
  manuelle: 'Manuelle',
  automatique: 'Automatique',
}

export const STATUS_LABELS: Record<string, string> = {
  draft: 'Brouillon',
  published: 'Publié',
  archived: 'Archivé',
  sold: 'Vendu',
}

export const LEAD_STATUS_LABELS: Record<string, string> = {
  new: 'Nouveau',
  replied: 'Répondu',
  archived: 'Archivé',
}

export const CHANNEL_LABELS: Record<string, string> = {
  form: 'Formulaire',
  whatsapp: 'WhatsApp',
  tel: 'Téléphone',
  email: 'Email',
}

