import { createServerFn } from '@tanstack/react-start'
import {
  createCloudinaryUploadSignature,
  getCloudinaryUploadConfig,
} from '#/lib/cloudinary'

export const getCloudinaryUploadWidgetConfig = createServerFn({
  method: 'GET',
}).handler(() => getCloudinaryUploadConfig())

export const signUploadWidget = createServerFn({ method: 'POST' })
  .validator((data: unknown) => data)
  .handler(({ data }) => ({
    signature: createCloudinaryUploadSignature(data),
  }))
