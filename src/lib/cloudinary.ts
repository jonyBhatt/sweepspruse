import { v2 as cloudinary } from 'cloudinary'

export const CLOUDINARY_UPLOAD_FOLDER = 'sweepspruse/junk-removal'

interface CloudinaryCredentials {
  cloudName: string
  apiKey: string
  apiSecret: string
}

function getCloudinaryCredentials(): CloudinaryCredentials {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      'Cloudinary upload is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
    )
  }

  return { cloudName, apiKey, apiSecret }
}

export function getCloudinaryUploadConfig() {
  const { cloudName, apiKey } = getCloudinaryCredentials()
  return { cloudName, apiKey, folder: CLOUDINARY_UPLOAD_FOLDER }
}

export function createCloudinaryUploadSignature(data: unknown) {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('Invalid Cloudinary upload signature parameters.')
  }

  const params = data as Record<string, unknown>
  const keys = Object.keys(params)
  const timestamp = params.timestamp

  if (
    keys.length !== 3 ||
    !keys.includes('folder') ||
    !keys.includes('source') ||
    !keys.includes('timestamp') ||
    params.folder !== CLOUDINARY_UPLOAD_FOLDER ||
    params.source !== 'uw' ||
    typeof timestamp !== 'number' ||
    !Number.isInteger(timestamp)
  ) {
    throw new Error('Invalid Cloudinary upload signature parameters.')
  }

  const now = Math.floor(Date.now() / 1000)
  if (timestamp < now - 3600 || timestamp > now + 300) {
    throw new Error('Cloudinary upload signature timestamp is invalid.')
  }

  const { apiSecret } = getCloudinaryCredentials()
  return cloudinary.utils.api_sign_request(
    { folder: CLOUDINARY_UPLOAD_FOLDER, source: 'uw', timestamp },
    apiSecret,
  )
}
