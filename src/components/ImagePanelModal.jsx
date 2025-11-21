import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const ImagePanelModal = ({ images = [], index = 0, isOpen, onClose, onPrev, onNext }) => {
  // Close on ESC - must be called before any early returns
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  if (!isOpen || !images || images.length === 0) return null

  let src = ''
  try {
    src = new URL(images[index], import.meta.env.BASE_URL).href
  } catch {
    src = images[index] || ''
  }

  const content = (
    <div
      className="fixed inset-0 modal-overlay bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
    >
      <div
        className="modal-panel relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button top-right styled like primary button */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="btn btn-primary modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image container */}
        <div className="w-full h-full p-4 flex items-center justify-center">
          <img
            src={src}
            alt="Property image"
            className="max-h-[70vh] max-w-full object-contain rounded-lg border"
          />
        </div>

        {/* Navigation controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-black text-white transition shadow"
              aria-label="Previous"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-black text-white transition shadow"
              aria-label="Next"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>
    </div>
  )

  return createPortal(content, document.body)
}

export default ImagePanelModal