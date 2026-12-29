import { Info, X } from 'lucide-react'
import { useQuoteStore } from '../../store/useQuoteStore'
import { CloudinaryUploadWidget } from '#/components/shared/CloudinaryUploadWidget'
import type { CloudinaryUploadedImage } from '#/components/shared/CloudinaryUploadWidget'

interface JunkRemovalDetailsProps {
  onChange: () => void
}

export function JunkRemovalDetails({ onChange }: JunkRemovalDetailsProps) {
  const { details, setDetails } = useQuoteStore()

  const handlePhotoUpload = (image: CloudinaryUploadedImage) => {
    setDetails({
      category: 'junk-cleaning',
      photoUrl: image.secure_url,
      photoName: image.original_filename,
    })
    onChange()
  }

  const photoUrl =
    details?.category === 'junk-cleaning' ? details.photoUrl : undefined
  const photoName =
    details?.category === 'junk-cleaning' ? details.photoName : undefined

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-sans font-bold text-2xl text-[#1A2E22]">
          Junk Removal Details
        </h2>
        <p className="text-sm text-[#5A655E] mt-1">
          We are always available to handle your junk removal needs at a very
          affordable cost.
        </p>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-[#EBECE4] border border-[#DCDED4] text-xs sm:text-sm text-[#1A2E22]">
        <Info className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
        <p>
          <span className="font-semibold">Hand-carried items only:</span> We do
          not use trucks or heavy vehicles, so we handle lightweight, manageable
          junk by hand.
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A655E]">
          Upload or Take a Photo (Optional)
        </label>
        {photoUrl ? (
          <div className="relative rounded-2xl overflow-hidden border border-[#E6E4DA] bg-white p-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={photoUrl}
                alt="Uploaded junk preview"
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-medium text-[#1A2E22]">
                  {photoName || 'Photo uploaded'}
                </p>
                <p className="text-xs text-[#2F6B48]">
                  Photo uploaded and ready to include with your quote.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDetails({
                  photoUrl: undefined,
                  photoName: undefined,
                })
                onChange()
              }}
              className="p-2 rounded-lg hover:bg-[#F5F4ED] text-[#5A655E] cursor-pointer"
              aria-label="Remove photo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : null}
        <CloudinaryUploadWidget onUploadSuccess={handlePhotoUpload} />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="junk-desc"
          className="block text-xs font-medium text-[#1A2E22]"
        >
          Describe your items{' '}
          {photoUrl ? '(Optional)' : '(Required if no photo)'}
        </label>
        <textarea
          id="junk-desc"
          rows={3}
          value={
            details && 'description' in details
              ? (details.description ?? '')
              : ''
          }
          onChange={(e) => {
            setDetails({
              category: 'junk-cleaning',
              description: e.target.value,
            })
            onChange()
          }}
          placeholder="e.g., 4 boxes of old books, small wooden chair..."
          className="w-full rounded-xl bg-white border border-[#E6E4DA] px-4 py-3 text-sm text-[#1A2E22] placeholder:text-[#8E9690] focus:outline-none focus:ring-2 focus:ring-[#2F6B48]/25 focus:border-[#2F6B48] resize-none"
        />
      </div>
    </div>
  )
}
