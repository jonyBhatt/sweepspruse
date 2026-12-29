import { useEffect, useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import {
  getCloudinaryUploadWidgetConfig,
  signUploadWidget,
} from '#/actions/cloudinary/cloudinary.function'

export interface CloudinaryUploadedImage {
  secure_url: string
  original_filename: string
}

interface CloudinaryUploadWidgetProps {
  onUploadSuccess: (image: CloudinaryUploadedImage) => void
}

export function CloudinaryUploadWidget({
  onUploadSuccess,
}: CloudinaryUploadWidgetProps) {
  const widgetRef = useRef<{ open: () => void; destroy: () => void } | null>(
    null,
  )
  const onUploadSuccessRef = useRef(onUploadSuccess)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    onUploadSuccessRef.current = onUploadSuccess
  }, [onUploadSuccess])

  useEffect(() => {
    let isMounted = true
    let interval: ReturnType<typeof setInterval> | undefined
    let timeout: ReturnType<typeof setTimeout> | undefined

    const initializeWidget = async () => {
      try {
        const { cloudName, apiKey, folder } =
          await getCloudinaryUploadWidgetConfig()

        if (!isMounted) return
        if (!window.cloudinary) {
          throw new Error('The Cloudinary upload widget could not be loaded.')
        }

        widgetRef.current = window.cloudinary.createUploadWidget(
          {
            cloudName,
            apiKey,
            folder,
            sources: ['local', 'camera'],
            multiple: false,
            maxFileSize: 10 * 1024 * 1024,
            clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
            uploadSignature: (callback, paramsToSign) => {
              void signUploadWidget({ data: paramsToSign })
                .then(({ signature }) => callback(signature))
                .catch(() => {
                  if (isMounted) {
                    setError('Could not prepare the upload. Please try again.')
                  }
                  callback('')
                })
            },
          },
          (uploadError, result) => {
            if (!isMounted) return

            if (uploadError) {
              setError('The photo could not be uploaded. Please try again.')
              return
            }

            if (result.event === 'success') {
              setError(null)
              onUploadSuccessRef.current({
                secure_url: result.info.secure_url,
                original_filename: result.info.original_filename,
              })
            }
          },
        )
        setIsReady(true)
      } catch (initializationError) {
        if (!isMounted) return
        setError(
          initializationError instanceof Error
            ? initializationError.message
            : 'Could not initialize the Cloudinary upload widget.',
        )
      }
    }

    if (window.cloudinary) {
      void initializeWidget()
    } else {
      interval = setInterval(() => {
        if (!window.cloudinary) return
        if (interval) clearInterval(interval)
        if (timeout) clearTimeout(timeout)
        void initializeWidget()
      }, 200)
      timeout = setTimeout(() => {
        if (interval) clearInterval(interval)
        if (isMounted) {
          setError('The Cloudinary upload widget could not be loaded.')
        }
      }, 15000)
    }

    return () => {
      isMounted = false
      if (interval) clearInterval(interval)
      if (timeout) clearTimeout(timeout)
      widgetRef.current?.destroy()
      widgetRef.current = null
    }
  }, [])

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => widgetRef.current?.open()}
        disabled={!isReady}
        className="inline-flex items-center gap-2 rounded-xl border border-[#D6D4C8] bg-white px-4 py-3 text-sm font-medium text-[#1A2E22] transition-colors hover:border-[#2F6B48] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Upload className="h-4 w-4 text-[#2F6B48]" />
        {isReady ? 'Upload or take a photo' : 'Preparing photo upload...'}
      </button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
