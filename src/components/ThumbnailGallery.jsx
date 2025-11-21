import React, { useState } from 'react'
import ImagePanelModal from './ImagePanelModal'

const ThumbnailGallery = ({ images = [] }) => {
  const uniqueImages = Array.from(new Set(images.filter(Boolean)))
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [index, setIndex] = useState(0)

  if (!uniqueImages.length) return null

  return (
    <div className="mt-6">
      <h3 className="text-2xl font-display font-bold text-brand mb-3">Woningafbeeldingen</h3>
      {/* Responsive grid: 2 columns on mobile, scales up on larger screens */}
      <div
        className="responsive-thumb-grid"
        aria-label="Responsive thumbnail gallery of property images"
      >
        {uniqueImages.map((src, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => { setIndex(idx); setLightboxOpen(true) }}
            className="group w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow transition focus:outline-none focus:ring-2 focus:ring-black/20"
            aria-label={`Open afbeelding ${idx + 1} in lightbox`}
          >
            {/* Maintain consistent thumbnail shape using aspect ratio */}
            <div className="w-full aspect-[4/3]">
              <img
                src={src}
                alt={`Property image ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <ImagePanelModal
          images={uniqueImages}
          index={index}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => setIndex((i) => (i - 1 + uniqueImages.length) % uniqueImages.length)}
          onNext={() => setIndex((i) => (i + 1) % uniqueImages.length)}
        />
      )}
    </div>
  )
}

export default ThumbnailGallery