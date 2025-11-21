import React from 'react'
import FeatureItem from './FeatureItem'
import ThumbnailGallery from './ThumbnailGallery'

const FeaturesSection = ({ features = [], description, images = [] }) => {
  if (!features || features.length === 0) return null
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {description && (
          <div className="mb-6">
            <h3 className="text-2xl font-display font-bold text-brand">Korte omschrijving</h3>
            <p className="text-gray-700">{description}</p>
            <ThumbnailGallery images={images} />
          </div>
        )}
        <div className="mb-4">
          <h3 className="text-2xl font-display font-bold text-brand">Kenmerken</h3>
          <p className="text-gray-600">Belangrijkste kenmerken van de woning.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-3 md:gap-4">
          {features.map((f, i) => (
            <FeatureItem key={i} label={f} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection