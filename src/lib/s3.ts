import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import sharp from 'sharp'

const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
  },
})

const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'anisauto-images'
const PUBLIC_URL = process.env.S3_PUBLIC_URL || ''

export interface UploadResult {
  url: string
  thumbnailUrl: string
  key: string
}

export async function uploadImage(
  file: Buffer,
  filename: string,
  vehicleId: string
): Promise<UploadResult> {
  const timestamp = Date.now()
  const cleanFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_')
  const key = `vehicles/${vehicleId}/${timestamp}-${cleanFilename}`
  const thumbnailKey = `vehicles/${vehicleId}/thumb-${timestamp}-${cleanFilename}`

  // Optimize main image (max 1920px, quality 85)
  const optimizedBuffer = await sharp(file)
    .resize(1920, 1440, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer()

  // Create thumbnail (400px)
  const thumbnailBuffer = await sharp(file)
    .resize(400, 300, { fit: 'cover' })
    .jpeg({ quality: 80 })
    .toBuffer()

  // Upload main image
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: optimizedBuffer,
      ContentType: 'image/jpeg',
      CacheControl: 'public, max-age=31536000',
    })
  )

  // Upload thumbnail
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: thumbnailKey,
      Body: thumbnailBuffer,
      ContentType: 'image/jpeg',
      CacheControl: 'public, max-age=31536000',
    })
  )

  const url = `${PUBLIC_URL}/${key}`
  const thumbnailUrl = `${PUBLIC_URL}/${thumbnailKey}`

  return { url, thumbnailUrl, key }
}

export async function deleteImage(key: string): Promise<void> {
  // Delete main image
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })
  )

  // Try to delete thumbnail too
  const thumbnailKey = key.replace(/\/([^/]+)$/, '/thumb-$1')
  try {
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: BUCKET_NAME,
        Key: thumbnailKey,
      })
    )
  } catch {
    // Thumbnail might not exist, ignore error
  }
}

export async function getPresignedUploadUrl(key: string): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    ContentType: 'image/jpeg',
  })

  return getSignedUrl(s3Client, command, { expiresIn: 3600 })
}

