import React, { Suspense } from 'react'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import HouseHeader from './components/HouseHeader'
import FloorPlan from './components/FloorPlan'
import FloorPlanAnnotated from './components/FloorPlanAnnotated'
import LoadingSpinner from './components/LoadingSpinner'
import { houseData } from './data/houseData'
import SummaryRow from './components/SummaryRow'
import FeaturesSection from './components/FeaturesSection'
import ThumbnailGallery from './components/ThumbnailGallery'
import FeatureItem from './components/FeatureItem'

function App() {
  const allImages = Array.from(new Set([
    houseData.heroImage,
    ...((houseData.rooms || []).flatMap((r) => r.images || []))
  ].filter(Boolean)))
  return (
    <div className="min-h-screen bg-white">
      
      {/* Header Section with overlapping summary bar */}
        <HouseHeader house={houseData} />
        <SummaryRow house={houseData} />
    
      {/* Main Content */}
      <main className="container mx-auto px-4 pt-24 md:pt-28 lg:pt-32 pb-10">
        <div className="max-w-5xl mx-auto">
          {/* Description Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="panel-card bg-white rounded-2xl p-8 shadow-xl border border-gray-200 mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-brand">Omschrijving</h2>
            <p className="text-gray-700 mt-3">{houseData.description}</p>
          </motion.section>

          {/* Gallery Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="panel-card bg-white rounded-2xl p-8 shadow-xl border border-gray-200 mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-brand">Foto Galerij</h2>
            <ThumbnailGallery images={allImages} />
          </motion.section>

          {/* Features & Amenities Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="panel-card bg-white rounded-2xl p-8 shadow-xl border border-gray-200 mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-brand">Features & Amenities</h2>
            <p className="text-gray-600 mt-2">Belangrijkste kenmerken van de woning.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 md:gap-4 mt-6">
              {(houseData.features || []).map((f, i) => (
                <FeatureItem key={i} label={f} />
              ))}
            </div>
          </motion.section>
          {/* Floor Plan Section - Single source of truth for interactions and details */}
          <motion.div id="floorplan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="panel-card bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-display font-bold text-brand flex items-center gap-3">
                  <Home size={28} className="text-accent" />
                  Interactieve Plattegrond
                </h2>
                <p className="text-gray-600 mt-2">Klik op een kamer voor details en foto&apos;s.</p>
              </div>
            </div>
            {/* Inline Floor Plan */}
            <FloorPlan />
          </motion.div>

          {/* Annotorious-driven section to demonstrate editor output */}
          <motion.div id="floorplan-annotorious"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="panel-card bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mt-10"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-display font-bold text-brand flex items-center gap-3">
                  <Home size={28} className="text-accent" />
                  Plattegrond via Editor Hotspots
                </h2>
                <p className="text-gray-600 mt-2">Hotspots komen uit de editor (/editor). Tag = kamernaam.</p>
              </div>
            </div>
            <FloorPlanAnnotated />
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default App
