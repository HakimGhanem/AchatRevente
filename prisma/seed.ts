import { PrismaClient, VehicleStatus, FuelType, TransmissionType } from '@prisma/client'

const prisma = new PrismaClient()

function generateSlug(brand: string, model: string, year: number): string {
  return `${brand}-${model}-${year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function main() {
  // Clear existing data
  await prisma.vehicleImage.deleteMany()
  await prisma.lead.deleteMany()
  await prisma.contactEvent.deleteMany()
  await prisma.vehicle.deleteMany()

  // Create default settings
  await prisma.settings.upsert({
    where: { id: 'main' },
    update: {
      brandName: 'AnisAuto',
      email: 'contact@anisauto.fr',
    },
    create: {
      id: 'main',
      brandName: 'AnisAuto',
      phone: '+33 6 12 34 56 78',
      whatsappNumber: '33612345678',
      email: 'contact@anisauto.fr',
      city: 'Paris',
      openingHours: 'Lun-Sam: 9h-19h',
      heroTitle: 'Trouvez votre prochain véhicule',
      heroSubtitle: 'Annonces simples, infos claires, contact direct.',
      aboutText: `AnisAuto est une vitrine d'annonces de véhicules sélectionnés. L'objectif est simple : des annonces propres, des informations claires et un contact direct.

Si un véhicule vous intéresse, écrivez-nous sur WhatsApp ou appelez-nous : on répond rapidement.`,
    },
  })

  // Vehicle images (using Unsplash free images)
  const vehicleImages = {
    peugeot308: [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    ],
    renaultClio: [
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    ],
    vwGolf: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
    ],
    bmw3: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&q=80',
    ],
    tesla3: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
      'https://images.unsplash.com/photo-1561580125-028ee3bd62eb?w=800&q=80',
    ],
    audiA4: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80',
    ],
    mercedesC: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
    ],
    toyota: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&q=80',
    ],
  }

  // Create sample vehicles with images
  const vehicles = [
    {
      brand: 'Peugeot',
      model: '308',
      trim: 'GT Line',
      year: 2021,
      price: 18500,
      negotiable: true,
      mileage: 45000,
      fuel: FuelType.diesel,
      transmission: TransmissionType.automatique,
      power: 130,
      critair: '2',
      city: 'Paris',
      postalCode: '75001',
      description: `Belle Peugeot 308 GT Line en excellent état.

• Carnet d'entretien complet
• Révision récente
• Pneus neufs
• Intérieur cuir/alcantara
• GPS, caméra de recul, régulateur adaptatif

Véhicule non-fumeur, toujours garé en garage. À voir absolument !`,
      images: vehicleImages.peugeot308,
    },
    {
      brand: 'Renault',
      model: 'Clio',
      trim: 'Intens',
      year: 2020,
      price: 14900,
      negotiable: false,
      mileage: 52000,
      fuel: FuelType.essence,
      transmission: TransmissionType.manuelle,
      power: 100,
      critair: '1',
      city: 'Lyon',
      postalCode: '69001',
      description: `Renault Clio 5 Intens, très bien entretenue.

• Première main
• Entretien chez Renault
• Apple CarPlay / Android Auto
• Aide au stationnement
• Jantes alliage 17"

Parfaite pour la ville comme pour les longs trajets.`,
      images: vehicleImages.renaultClio,
    },
    {
      brand: 'Volkswagen',
      model: 'Golf',
      trim: 'R-Line',
      year: 2022,
      price: 26900,
      negotiable: true,
      mileage: 28000,
      fuel: FuelType.hybride,
      transmission: TransmissionType.automatique,
      power: 204,
      critair: '1',
      city: 'Marseille',
      postalCode: '13001',
      description: `Golf 8 hybride rechargeable en finition R-Line.

• Garantie constructeur jusqu'en 2025
• Pack Driver Assist
• Toit ouvrant panoramique
• Affichage tête haute
• Matrix LED

Véhicule comme neuf, très faible consommation.`,
      images: vehicleImages.vwGolf,
    },
    {
      brand: 'BMW',
      model: 'Série 3',
      trim: '320d Sport',
      year: 2019,
      price: 29500,
      negotiable: true,
      mileage: 78000,
      fuel: FuelType.diesel,
      transmission: TransmissionType.automatique,
      power: 190,
      critair: '2',
      city: 'Bordeaux',
      postalCode: '33000',
      description: `BMW 320d pack Sport, entretien complet BMW.

• Boîte automatique 8 rapports
• GPS Professional
• Sièges sport cuir Dakota
• Jantes 18" M Sport
• Park Assist

Historique complet, carnet à jour.`,
      images: vehicleImages.bmw3,
    },
    {
      brand: 'Tesla',
      model: 'Model 3',
      trim: 'Grande Autonomie',
      year: 2023,
      price: 39900,
      negotiable: false,
      mileage: 15000,
      fuel: FuelType.electrique,
      transmission: TransmissionType.automatique,
      power: 351,
      critair: '0',
      city: 'Paris',
      postalCode: '75015',
      description: `Tesla Model 3 Grande Autonomie, comme neuve.

• Autopilot de base
• Intérieur blanc
• Jantes 19" Sport
• Garantie Tesla transférable
• Supercharge gratuit 1 an

~550km d'autonomie réelle, batterie en parfait état.`,
      images: vehicleImages.tesla3,
    },
    {
      brand: 'Audi',
      model: 'A4',
      trim: 'S-Line',
      year: 2020,
      price: 32500,
      negotiable: true,
      mileage: 62000,
      fuel: FuelType.diesel,
      transmission: TransmissionType.automatique,
      power: 163,
      critair: '2',
      city: 'Nice',
      postalCode: '06000',
      description: `Audi A4 Avant S-Line en excellent état.

• Virtual Cockpit
• MMI Navigation Plus
• Bang & Olufsen
• Toit panoramique
• Matrix LED

Véhicule familial spacieux et performant.`,
      images: vehicleImages.audiA4,
    },
    {
      brand: 'Mercedes',
      model: 'Classe C',
      trim: 'AMG Line',
      year: 2021,
      price: 38900,
      negotiable: true,
      mileage: 35000,
      fuel: FuelType.hybride,
      transmission: TransmissionType.automatique,
      power: 204,
      critair: '1',
      city: 'Toulouse',
      postalCode: '31000',
      description: `Mercedes Classe C AMG Line hybride.

• MBUX avec écran 12.3"
• Burmester Sound System
• Pack Advanced Plus
• Sièges chauffants
• Keyless-Go

Confort et prestance Mercedes.`,
      images: vehicleImages.mercedesC,
    },
    {
      brand: 'Toyota',
      model: 'Yaris Cross',
      trim: 'Première',
      year: 2022,
      price: 24500,
      negotiable: false,
      mileage: 22000,
      fuel: FuelType.hybride,
      transmission: TransmissionType.automatique,
      power: 116,
      critair: '1',
      city: 'Nantes',
      postalCode: '44000',
      description: `Toyota Yaris Cross hybride Première.

• Garantie Toyota 5 ans
• Toyota Safety Sense 2.0
• JBL Premium Audio
• Toit bi-ton
• Hayon électrique

SUV compact économique et fiable.`,
      images: vehicleImages.toyota,
    },
  ]

  for (const vehicleData of vehicles) {
    const { images, ...data } = vehicleData
    const slug = generateSlug(data.brand, data.model, data.year)
    const title = `${data.brand} ${data.model} ${data.trim || ''} – ${data.year}`.trim()

    await prisma.vehicle.create({
      data: {
        slug,
        status: VehicleStatus.published,
        title,
        publishedAt: new Date(),
        ...data,
        images: {
          create: images.map((url, index) => ({
            url,
            thumbnail: url,
            position: index,
          })),
        },
      },
    })
  }

  console.log('✅ Seed completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
