import React from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import RoomDetails from './RoomDetails'

const RoomDetailsModal = ({ room, isOpen, onClose }) => {
  if (!isOpen || !room) return null

  const modalContent = (
    <div
      className="fixed inset-0 modal-overlay bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Details voor ${room?.name || 'kamer'}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header and original top-right close button removed as requested */}

        {/* Body: reuse RoomDetails component */}
        <div className="p-6">
          <RoomDetails room={room} onView3D={() => { /* keep slot for future 3D modal */ }} onClose={onClose} />
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default RoomDetailsModal
