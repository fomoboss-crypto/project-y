import React from 'react'
import { motion } from 'framer-motion'

const HouseHeader = ({ house }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Full-bleed hero */}
      <div className="relative w-full hero-container min-h-[60vh] md:min-h-[65vh] lg:min-h-[70vh]">
        <img
          src={house?.heroImage || ''}
          alt={house?.title || ''}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.25) 100%)'
          }}
        />

        {/* Centered overlay content */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-4 w-full">
          <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
            {/* Address removed from header as requested */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-title text-white font-display font-bold text-4xl md:text-6xl lg:text-7xl drop-shadow-xl"
            >
              {house?.title || ''}
            </motion.h1>
            <div className="mt-6 flex items-center justify-center gap-4">
              <a
                href="#floorplan"
                className="btn-hero-primary px-6 py-3 rounded-2xl bg-black/90 text-white font-semibold shadow-md hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 transition"
              >
                Floor Plan
              </a>
              <a
                href="tel:+31000000000"
                className="btn-hero-secondary px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-gray-900 font-semibold shadow-md hover:from-amber-400 hover:to-amber-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Divider to content below */}
      <div className="border-b" />
    </motion.header>
  )
}

export default HouseHeader
