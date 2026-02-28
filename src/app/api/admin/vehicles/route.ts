import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'
import { generateSlug, generateVehicleTitle } from '@/lib/utils'

export async function POST(request: Request) {
  try {
    // Check admin auth
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const body = await request.json()
    const {
      brand,
      model,
      trim,
      year,
      price,
      negotiable,
      mileage,
      fuel,
      transmission,
      power,
      city,
      postalCode,
      description,
      status,
      imageUrls,
    } = body

    // Validation
    if (!brand || !model || !year || !price || !mileage || !fuel || !transmission || !city) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    // Generate slug and title
    const baseSlug = generateSlug(brand, model, year)
    let slug = baseSlug
    let counter = 1

    // Check for existing slug and make unique
    while (await prisma.vehicle.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    const title = generateVehicleTitle(brand, model, trim, year)

    // Create vehicle
    const vehicle = await prisma.vehicle.create({
      data: {
        slug,
        title,
        brand,
        model,
        trim: trim || null,
        year,
        price,
        negotiable: negotiable || false,
        mileage,
        fuel,
        transmission,
        power: power || null,
        city,
        postalCode: postalCode || null,
        description: description || `${title} - ${mileage} km - ${city}`,
        status: status || 'draft',
        publishedAt: status === 'published' ? new Date() : null,
        images: imageUrls && imageUrls.length > 0 ? {
          create: imageUrls.map((url: string, index: number) => ({
            url,
            position: index,
          })),
        } : undefined,
      },
      include: {
        images: true,
      },
    })

    return NextResponse.json({ success: true, vehicle })
  } catch (error) {
    console.error('Create vehicle error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const vehicles = await prisma.vehicle.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        images: {
          orderBy: { position: 'asc' },
          take: 1,
        },
      },
    })

    return NextResponse.json(vehicles)
  } catch (error) {
    console.error('Get vehicles error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

