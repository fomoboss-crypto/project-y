import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'

// Fullscreen image lightbox for desktop and mobile
const ImageLightbox = ({ images = [], index = 0, onClose, onPrev, onNext }) => {
  const [imageError, setImageError] = useState(false)
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)
  const wheelLockTs = useRef(0)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  const hasImages = images && images.length > 0
  // Resolve asset path against Vite base URL to avoid 404s when using absolute '/assets/...'
  let src = ''
  if (hasImages) {
    try {
      // If the string is already an absolute URL, new URL will keep it as-is.
      src = new URL(images[index], import.meta.env.BASE_URL).href
    } catch {
      // Fallback to raw string if resolution fails
      src = images[index] || ''
    }
  }

  useEffect(() => {
    // Reset error state whenever the source changes
    setImageError(false)
  }, [src])

  const handleTouchStart = (e) => {
    const t = e.touches?.[0]
    if (!t) return
    touchStartX.current = t.clientX
    touchStartY.current = t.clientY
  }

  const handleTouchEnd = (e) => {
    const t = e.changedTouches?.[0]
    if (!t) return
    const dx = t.clientX - (touchStartX.current ?? t.clientX)
    const dy = t.clientY - (touchStartY.current ?? t.clientY)
    const absX = Math.abs(dx)
    const absY = Math.abs(dy)
    // Prefer horizontal swipe; threshold 40px
    if (absX > 40 && absX > absY) {
      if (dx < 0) onNext?.()
      else onPrev?.()
    }
  }

  const handleWheel = (e) => {
    const now = Date.now()
    if (now - wheelLockTs.current < 250) return
    wheelLockTs.current = now
    if (e.deltaY > 0) onNext?.()
    else if (e.deltaY < 0) onPrev?.()
  }

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      >
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <div className="text-white text-sm opacity-80">
            {hasImages ? `${index + 1} / ${images.length}` : ''}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onClose?.() }}
            className="p-2 rounded-full bg-white/90 hover:bg-white text-gray-900 transition shadow"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content area: image or message */}
        <div
          className="h-full w-full flex items-center justify-center p-4"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          {hasImages && !imageError ? (
            <div className="relative inline-block">
              <motion.img
                key={src}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                src={src}
                alt="Room photo"
                className="max-h-[80vh] max-w-[95vw] object-contain rounded-2xl shadow-2xl ring-1 ring-white/10 filter contrast-105 saturate-110 brightness-95"
                onError={(e) => {
                  // Graceful fallback: set error and swap to neutral placeholder
                  setImageError(true)
                  e.currentTarget.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
                    `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
                      <defs>
                        <linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>
                          <stop offset='0%' stop-color='rgba(17,17,17,0.9)'/>
                          <stop offset='100%' stop-color='rgba(34,34,34,0.7)'/>
                        </linearGradient>
                      </defs>
                      <rect width='100%' height='100%' fill='url(#g)'/>
                    </svg>`
                  )
                }}
              />
              {/* Subtle vignette overlay */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background:
                    'radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.25) 100%)'
                }}
              />
            </div>
          ) : (
            <div className="max-w-lg w-full text-center px-6 py-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center justify-center mb-3">
                <ImageOff className="text-white/80" size={36} />
              </div>
              <h4 className="text-white font-semibold mb-2">
                {hasImages ? 'Image unavailable' : 'No images available for this room'}
              </h4>
              <p className="text-white/70 text-sm">
                {hasImages
                  ? 'We could not load this photo. Try navigating to the next image or close the gallery.'
                  : 'This room has no photos yet. Please select a different room or close the gallery.'}
              </p>
            </div>
          )}
        </div>

        {/* Navigation controls */}
        {hasImages && !imageError && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); onPrev?.() }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-black text-white transition shadow"
              aria-label="Previous"
            >
              <ChevronLeft size={26} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onNext?.() }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-black text-white transition shadow"
              aria-label="Next"
            >
              <ChevronRight size={26} />
            </button>
          </>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}

export default ImageLightbox