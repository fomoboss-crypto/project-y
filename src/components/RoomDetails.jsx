import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Eye, Camera, Ruler, X } from 'lucide-react'
import LazyImage from './LazyImage'

const RoomDetails = ({ room, onView3D, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [imageLoading, setImageLoading] = useState(false)

  if (!room) {
    return (
      <div className="card h-96 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">Select a Room</h3>
          <p>Click on any room in the floor plan to view details and photos</p>
        </div>
      </div>
    )
  }

  const nextImage = () => {
    setImageLoading(true)
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length)
  }

  const prevImage = () => {
    setImageLoading(true)
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length)
  }

  const goToImage = (index) => {
    setImageLoading(true)
    setCurrentImageIndex(index)
  }

  return (
    <motion.div
      key={room.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Room Header */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{room.name}</h2>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Ruler className="w-4 h-4" />
                <span>{room.size}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Camera className="w-4 h-4" />
                <span>{room.images.length} photos</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={onClose}
            aria-label="Close"
            className="btn btn-primary flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <p className="text-gray-700 leading-relaxed">{room.description}</p>
      </div>

      {/* Photo Gallery */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
        
        {/* Main Image */}
        <div className="relative mb-4">
          <div className="main-image rounded-lg overflow-hidden bg-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="image-layer"
              >
                <LazyImage
                  src={room.images[currentImageIndex]}
                  alt={`${room.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onLoad={() => setImageLoading(false)}
                />
              </motion.div>
            </AnimatePresence>
            
            {/* Loading Overlay */}
            {imageLoading && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <div className="loading"></div>
              </div>
            )}
          </div>
          
          {/* Navigation Arrows */}
          {room.images.length > 1 && (
            <>
              <button onClick={prevImage} className="nav-arrow nav-arrow--left">
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button onClick={nextImage} className="nav-arrow nav-arrow--right">
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </>
          )}
          
          {/* Image Counter */}
          <div className="image-counter">
            {currentImageIndex + 1} / {room.images.length}
          </div>
        </div>
        
        {/* Thumbnail Navigation */}
        {room.images.length > 1 && (
          <div className="thumbs-row">
            {room.images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`thumb-button ${index === currentImageIndex ? 'thumb-button--active' : ''}`}
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Room Features */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Features & Amenities</h3>
        <div className="grid grid-cols-2 gap-3">
          {room.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Explore This Room</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={onView3D}
            className="btn btn-primary w-full flex items-center justify-center space-x-2"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Launch 3D Tour</span>
          </button>
          
          <button
            onClick={() => window.open(room.images[currentImageIndex], '_blank')}
            className="btn btn-secondary w-full flex items-center justify-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>View Full Size</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default RoomDetails
