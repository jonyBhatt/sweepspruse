export {}

declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: {
          cloudName: string
          apiKey: string
          uploadSignature: (
            callback: (signature: string) => void,
            paramsToSign: Record<string, string | number>,
          ) => void
          folder?: string
          sources?: string[]
          multiple?: boolean
          maxFiles?: number
          maxFileSize?: number
          clientAllowedFormats?: string[]
        },
        callback: (
          error: unknown,
          result: {
            event: string
            info: {
              public_id: string
              secure_url: string
              original_filename: string
              [key: string]: unknown
            }
          },
        ) => void,
      ) => {
        open: () => void
        close: () => void
        destroy: () => void
      }
    }
  }
}
