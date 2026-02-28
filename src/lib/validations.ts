import { z } from 'zod'

export const vehicleSchema = z.object({
  title: z.string().min(5, 'Le titre doit contenir au moins 5 caractères').max(200),
  price: z.number().min(100, 'Le prix minimum est 100€').max(10000000),
  negotiable: z.boolean().default(false),
  brand: z.string().min(1, 'La marque est requise').max(50),
  model: z.string().min(1, 'Le modèle est requis').max(50),
  trim: z.string().max(100).optional().nullable(),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  mileage: z.number().min(0).max(1000000),
  fuel: z.enum(['essence', 'diesel', 'hybride', 'electrique', 'autre']),
  transmission: z.enum(['manuelle', 'automatique']),
  power: z.number().min(1).max(2000).optional().nullable(),
  critair: z.string().max(10).optional().nullable(),
  city: z.string().min(1, 'La ville est requise').max(100),
  postalCode: z.string().max(10).optional().nullable(),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères').max(5000),
  status: z.enum(['draft', 'published', 'archived', 'sold']).default('draft'),
  metaTitle: z.string().max(70).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
})

export const leadSchema = z.object({
  vehicleId: z.string().optional().nullable(),
  channel: z.enum(['form', 'whatsapp', 'tel', 'email']).default('form'),
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères').max(100),
  email: z.string().email('Email invalide'),
  phone: z.string().max(20).optional().nullable(),
  message: z.string().min(5, 'Le message doit contenir au moins 5 caractères').max(2000),
  consent: z.boolean().refine(val => val === true, 'Vous devez accepter la politique de confidentialité'),
})

export const contactEventSchema = z.object({
  vehicleId: z.string().optional().nullable(),
  channel: z.enum(['whatsapp', 'tel', 'email']),
})

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Mot de passe trop court'),
})

export const searchParamsSchema = z.object({
  q: z.string().optional(),
  brand: z.string().optional(),
  priceMin: z.coerce.number().optional(),
  priceMax: z.coerce.number().optional(),
  yearMin: z.coerce.number().optional(),
  yearMax: z.coerce.number().optional(),
  mileageMax: z.coerce.number().optional(),
  fuel: z.enum(['essence', 'diesel', 'hybride', 'electrique', 'autre']).optional(),
  transmission: z.enum(['manuelle', 'automatique']).optional(),
  city: z.string().optional(),
  status: z.enum(['draft', 'published', 'archived', 'sold']).optional(),
  sort: z.enum(['newest', 'oldest', 'price_asc', 'price_desc', 'mileage_asc', 'year_desc']).default('newest'),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(12),
})

export type VehicleInput = z.infer<typeof vehicleSchema>
export type LeadInput = z.infer<typeof leadSchema>
export type SearchParams = z.infer<typeof searchParamsSchema>

